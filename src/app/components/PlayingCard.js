const suitSymbols = {Hearts: '♥', Diamonds: '♦', Clubs: '♣', Spades: '♠'};
const suitColors = {Hearts: 'text-rose-500', Diamonds: 'text-rose-500', Clubs: 'text-slate-900', Spades: 'text-slate-900' };

export default function PlayingCard({card, hidden = false}){
    if (hidden || !card){
        return (
        <div className="w-20 h-28 rounded-xl bg-slate-800 border-2 border-slate-600 shadow-md flex items-center justify-center">
            <div className="w-14 h-20 rounded-lg border border-slate-700 bg-slate-900/50 flex items-center justify-center text-slate-600 font-bold">
                C
            </div>
        </div>
        );
    }
    const symbol = suitSymbols[card.suit];
    const colorClass = suitColors[card.suit];
    return (
    <div className={`w-20 h-28 rounded-xl bg-white border border-slate-300 shadow-md p-2 flex flex-col justify-between select-none ${colorClass}`}>
        <div className="text-left text-sm font-bold leading-none">{card.rank}{symbol}</div>
        <div className="text-center text-2xl leading-none">{symbol}</div>
        <div className="text-right text-sm font-bold leading-none rotate-180">{card.rank}{symbol}</div>
    </div>
    );


}