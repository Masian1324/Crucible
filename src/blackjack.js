const { createDeck, shuffleDeck, dealCards, formatCard } = require("./deck");
const shuffledDeck = shuffleDeck(createDeck());
const playerCards = dealCards(shuffledDeck, 2)
console.log("My hand:", playerCards.map(formatCard))