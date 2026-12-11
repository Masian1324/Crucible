function createDeck() {
  const suits = ['Hearts', 'Diamonds', 'Clubs', 'Spades'];
  const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  const deck = [];
  for (const suit in suits){
    for (const rank in ranks){
        deck.push({suit: suit, rank:rank})
    }
  }
  return deck
}
const myDeck = createDeck();
console.log(myDeck.length)



function shuffleDeck(deck){
  const shuffled = [...deck];
  for (let i = shuffleDeck.length - 1; i>0; i--){
    
  }
}