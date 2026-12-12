const { createDeck, shuffleDeck, dealCards, formatCard } = require("./deck");
const shuffledDeck = shuffleDeck(createDeck());
const playerCards = dealCards(shuffledDeck, 2)
console.log("My hand:", playerCards.map(formatCard))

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
const score = calculateScore(playerCards)
console.log("Score:", score)

function hit(deck, hand){
    hand.push(deck.pop());
    return hand
}
hit(shuffledDeck, playerCards);
console.log("After hit:", playerCards.map(formatCard));
console.log("New score:", calculateScore(playerCards));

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