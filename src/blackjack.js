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