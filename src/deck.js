function createDeck() {
  const suits = ['Hearts', 'Diamonds', 'Clubs', 'Spades'];
  const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  const deck = [];
  for (const suit of suits){
    for (const rank of ranks){
        deck.push({suit: suit, rank:rank})
    }
  }
  return deck
}
const myDeck = createDeck();
console.log(myDeck.length)



function shuffleDeck(deck){
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--){
    //this is just a random.randint()function
    const j = Math.floor(Math.random()*(i+1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

const shuffledDeck = shuffleDeck(myDeck);
console.log(shuffledDeck[0]);


function dealCards(deck, count){
  const hand = [];
  for (let i = 0; i<count;i++){
    hand.push(deck.pop());
  }
  return hand;
}



function formatCard(card){
  return `${card.rank} of ${card.suit}`;
}

console.log(formatCard(shuffledDeck[0]));

const playerHand = dealCards(shuffledDeck, 5);
console.log("Player's hand:", playerHand.map(formatCard));
console.log("Cards left:", shuffledDeck.length);