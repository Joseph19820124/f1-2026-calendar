import RaceCard from "@/components/RaceCard";
import { races2026, preSeasonTests } from "@/data/races";

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-800 bg-gradient-to-b from-gray-900 to-black py-20">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-1/4 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-3xl" />
          <div className="absolute -right-1/4 bottom-0 h-96 w-96 rounded-full bg-red-600/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <div className="mb-6 inline-block rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-400">
            New Era of Formula 1
          </div>
          <h1 className="mb-6 text-5xl font-black tracking-tight text-white md:text-7xl">
            <span className="gradient-text">2026</span> Season
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            The complete Formula 1 World Championship calendar featuring 24
            Grand Prix races across 5 continents. Experience the thrill of the
            new regulations era.
          </p>

          {/* Quick Stats */}
          <div className="mt-12 flex flex-wrap justify-center gap-8">
            <div className="rounded-2xl border border-gray-800 bg-gray-900/50 px-8 py-4 backdrop-blur-sm">
              <p className="text-3xl font-bold text-white">Mar 6</p>
              <p className="text-sm text-gray-400">Season Start</p>
            </div>
            <div className="rounded-2xl border border-gray-800 bg-gray-900/50 px-8 py-4 backdrop-blur-sm">
              <p className="text-3xl font-bold text-white">Dec 6</p>
              <p className="text-sm text-gray-400">Season End</p>
            </div>
            <div className="rounded-2xl border border-gray-800 bg-gray-900/50 px-8 py-4 backdrop-blur-sm">
              <p className="text-3xl font-bold text-red-500">6</p>
              <p className="text-sm text-gray-400">Sprint Weekends</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Season Testing */}
      <section className="border-b border-gray-800 bg-black py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-8 text-2xl font-bold text-white">
            Pre-Season Testing
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {preSeasonTests.map((test, index) => (
              <div
                key={index}
                className="rounded-xl border border-gray-800 bg-gradient-to-br from-gray-900 to-gray-800 p-6"
              >
                <div className="mb-2 flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-500/20 text-yellow-500">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-white">{test.name}</h3>
                </div>
                <p className="text-sm text-gray-400">{test.location}</p>
                <p className="mt-2 font-semibold text-yellow-500">
                  {test.dates}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Race Calendar */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl font-bold text-white">Race Calendar</h2>
              <p className="mt-2 text-gray-400">
                All 24 Grand Prix races of the 2026 season
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
                <span className="text-sm text-gray-400">Sprint Weekend</span>
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {races2026.map((race) => (
              <RaceCard key={race.round} race={race} />
            ))}
          </div>
        </div>
      </section>

      {/* Season Overview */}
      <section className="border-t border-gray-800 bg-gradient-to-b from-black to-gray-900 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-8 text-center text-3xl font-bold text-white">
            2026 Season Highlights
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-800 bg-gray-900/50 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-500/20">
                <svg
                  className="h-8 w-8 text-red-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold text-white">
                New Regulations
              </h3>
              <p className="text-gray-400">
                Revolutionary 2026 technical regulations featuring new power
                units and aerodynamic concepts
              </p>
            </div>
            <div className="rounded-2xl border border-gray-800 bg-gray-900/50 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/20">
                <svg
                  className="h-8 w-8 text-blue-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold text-white">
                Global Journey
              </h3>
              <p className="text-gray-400">
                Racing across 21 countries and 5 continents from Melbourne to
                Abu Dhabi
              </p>
            </div>
            <div className="rounded-2xl border border-gray-800 bg-gray-900/50 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/20">
                <svg
                  className="h-8 w-8 text-purple-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold text-white">
                Sprint Racing
              </h3>
              <p className="text-gray-400">
                6 action-packed Sprint weekends adding extra excitement to the
                championship battle
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
