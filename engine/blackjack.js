const { create } = require("domain");
const { createDeck, shuffleDeck, dealCards, formatCard } = require("./deck");
const readline = require('readline/promises');


function calculateScore(hand){
    let score = 0;
    let aceCount = 0;
    for (const card of hand){
        if (card.rank === 'A'){
            score += 11;
            aceCount++;
        }
        else if (card.rank === "J" || card.rank === "Q" || card.rank === "K"){
            score+=10;
        }
        else 
        {
            score += Number(card.rank);
        }
    }
    while (score > 21 && aceCount > 0) {
        score -= 10;
        aceCount -= 1;
    }
    return score;
}


function hit(deck, hand){
    hand.push(deck.pop());
    return hand
}


function playDealer(deck, dealerHand){
    while (calculateScore(dealerHand) < 17){
        hit(deck, dealerHand)
    }
    return dealerHand
}


function determineWinner(playerHand, dealerHand, bet){
    const playerScore = calculateScore(playerHand)
    const dealerScore = calculateScore(dealerHand)

    const playerBlackjack = playerHand.length === 2 && playerScore === 21;
    const dealerBlackjack = dealerHand.length === 2 && dealerScore === 21;
    if (playerBlackjack && dealerBlackjack){
        return { result: "push", payout: 0, message: "The dealer and the player both got a blackjack" }
    }
    else if (playerBlackjack){
        return { result: "blackjack", payout: Math.floor(bet * 1.5), message: "Blackjack! You win 3:2!" }
    }
    else if (dealerBlackjack){
        return { result: "lose", payout: -bet, message: "Dealer has Blackjack! Dealer wins." }
    }
    else if (playerScore > 21){
        return { result: "lose", payout: -bet, message: "Player busted" }
    }
    else if (dealerScore > 21){
        return { result: "win", payout: bet, message: "Dealer busted" }
    }
    else if (playerScore > dealerScore){
        return { result: "win", payout: bet, message: "Player wins!" }
    }
    else if (dealerScore > playerScore){
        return { result: "lose", payout: -bet, message: "Dealer wins!" }
    }
    else{
        return { result: "push", payout: 0, message: "The dealer and the player tied" }
    }
}


async function playBlackjack() {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    let bankroll = 1000;
    while (bankroll > 0){
        let bet = 0;

        while (bet<=0 || bet>bankroll || Number.isNaN(bet)){
            const answer = await rl.question(`You have ${bankroll} chips. Enter your bet:`);
            bet = Number(answer);
        }
        console.log(`You bet ${bet} chips!`);

        const deck = shuffleDeck(createDeck());
        const playerHand = dealCards (deck, 2)
        const dealerHand = dealCards(deck, 2);

        while (true){
            console.log(`Your hand: ${playerHand.map(formatCard).join(',')} (Score: ${calculateScore(playerHand)})`);
            console.log(`Dealer's first card: ${formatCard(dealerHand[0])}`);
            if (calculateScore(playerHand) >= 21) {break;}
            const choice = await rl.question("Do you want to hit or stand? ");
            const cleanChoice = choice.toLowerCase().trim(); 
            if (cleanChoice === 'hit'){
                hit(deck, playerHand);
            }
            else if (cleanChoice === "stand"){
                break;
            }
            else{
                console.log("Invalid choice. Please type 'hit' or 'stand'")
            }
        }
        if (calculateScore(playerHand) <= 21){
            playDealer(deck, dealerHand);
        }
        console.log(`Dealer's hand: ${dealerHand.map(formatCard).join(',')} (Score: ${calculateScore(dealerHand)})`);
        const outcome = determineWinner(playerHand, dealerHand, bet);
        bankroll += outcome.payout;
        console.log(outcome.message);
        console.log(`New bankroll: ${bankroll}`)

        if (bankroll>0){
            const again = await rl.question("Play another round? (y/n): ");
            if (again.toLowerCase().trim() !== 'y') { break; }
        }
    }
    if (bankroll <= 0) { console.log("You ran out of chips! Game over."); }
    rl.close()
}
module.exports = {calculateScore, hit, playDealer, determineWinner};
if (require.main === module){
    playBlackjack()
}