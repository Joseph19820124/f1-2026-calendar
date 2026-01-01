export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-800 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-red-700 shadow-lg shadow-red-500/30">
            <span className="text-xl font-black text-white">F1</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Formula 1</h1>
            <p className="text-xs text-gray-400">2026 Season Calendar</p>
          </div>
        </div>

        {/* Stats */}
        <div className="hidden items-center gap-8 md:flex">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">24</p>
            <p className="text-xs text-gray-400">Races</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">6</p>
            <p className="text-xs text-gray-400">Sprint Weekends</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">21</p>
            <p className="text-xs text-gray-400">Countries</p>
          </div>
        </div>

        {/* Year Badge */}
        <div className="rounded-full bg-gradient-to-r from-red-600 to-red-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-red-500/30">
          2026
        </div>
      </div>
    </header>
  );
}
