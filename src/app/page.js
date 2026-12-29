import PlayingCard from '@/components/PlayingCard';
export default function Home(){

  {/* Main 2-column app shell (dark background, full screen height) */}
  return(<div className="min-h-screen bg-slate-950 text-slate-100 flex">
    
    {/* Left Sidebar */}
    <aside className="w-64 bg-slate-900 border-r border-slate-800 p-6 flex flex-col justify-between">
      <div>
        {/* Crucible Logo and list of all games*/}
        <h1 className="text-2xl font-bold text-emerald-400 tracking-wider">Crucible</h1>

        <nav className = "mt-8 space-y-2">
        <div className="bg-slate-800 text-white px-3 py-2 rounded-lg font-medium">Blackjack</div>
        <div className="text-slate-400 px-3 py-2">Texas Hold'em</div>
        <div className="text-slate-400 px-3 py-2">Dou Di Zhu</div>
        </nav>

      </div>
      {/* Thing with Guest and Elo*/}
      <div className="text-sm text-slate-400 border-t border-slate-800 pt-4">Guest • Elo 1200</div>
    </aside>
    {/*Center Table*/}
    <main className="flex-1 p-8 flex items-center justify-center">
      {/*Center Blackjack Table*/}
      <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold">Blackjack</h2>
        <p className="text-slate-400 mt-2">Table ready — wiring up cards next!</p>
      </div>
    </main>

  </div>)
}