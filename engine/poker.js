const { createDeck, shuffleDeck, dealCards, formatCard } = require('./deck');
const RANK_VALUES = {'2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10, 'J': 11, 'Q': 12, 'K': 13, 'A': 14};

function getCardValue(card){
    return RANK_VALUES[card.rank]
}

function sortCards(cards){
    return [...cards].sort((a,b) => getCardValue(b)-getCardValue(a));
}

function getRankCounts(cards){
    const counts = {};
    for (const card of cards){
        const rank = card.rank;
        counts[rank] = (counts[rank] || 0)+1;
    }
    return counts;
}

function getSuitCounts(cards){
    const counts = {};
    for (const card of cards){
        const suit = card.suit;
        counts[suit] = (counts[suit] || 0)+1;
    }
    return counts;
}
