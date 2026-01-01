import { Race } from "@/data/races";

interface RaceCardProps {
  race: Race;
}

export default function RaceCard({ race }: RaceCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 p-1 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-red-500/20">
      <div className="relative h-full rounded-xl bg-gray-900 p-6">
        {/* Sprint Badge */}
        {race.isSprint && (
          <div className="absolute right-4 top-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            Sprint
          </div>
        )}

        {/* Round Number */}
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-700 text-xl font-bold text-white shadow-lg shadow-red-500/30">
            {race.round}
          </div>
          <span className="text-4xl">{race.flag}</span>
        </div>

        {/* Race Name */}
        <h3 className="mb-2 text-xl font-bold text-white group-hover:text-red-400 transition-colors">
          {race.name}
        </h3>

        {/* Circuit */}
        <p className="mb-4 text-sm text-gray-400">{race.circuit}</p>

        {/* Details */}
        <div className="space-y-2 border-t border-gray-700 pt-4">
          <div className="flex items-center gap-2 text-sm">
            <svg
              className="h-4 w-4 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="text-gray-300">
              {race.city}, {race.country}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <svg
              className="h-4 w-4 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="font-semibold text-white">{race.dates}</span>
          </div>
        </div>

        {/* Decorative Element */}
        <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br from-red-600/20 to-transparent blur-2xl transition-all duration-300 group-hover:from-red-600/40" />
      </div>
    </div>
  );
}
