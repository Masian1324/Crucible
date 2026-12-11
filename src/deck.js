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