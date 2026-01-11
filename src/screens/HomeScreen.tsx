import { useFestival } from '@/context/FestivalContext'
import { allFestivals, getFestivalsByState } from '@/data/moreFestivals'
import { ChevronRight } from 'lucide-react'

interface HomeScreenProps {
  onSelectFestival: (festivalId: string) => void
}

export default function HomeScreen({ onSelectFestival }: HomeScreenProps) {
  const { selectedStates } = useFestival()

  const personalizedFestivals = selectedStates.length > 0
    ? [...new Set(selectedStates.flatMap(state => getFestivalsByState(state)))]
    : allFestivals

  const upcomingFestival = personalizedFestivals[0]
  const storiesFestivals = personalizedFestivals.slice(0, 8)
  const feedFestivals = personalizedFestivals.slice(1)

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Header - Instagram style */}
      <header className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50">
        <div className="px-4 py-3 flex items-center justify-between">
          <h1 className="text-2xl font-black bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            Parampara
          </h1>
          <span className="text-2xl">🪔</span>
        </div>
      </header>

      {/* Stories - Horizontal scroll like Instagram */}
      <div className="border-b border-gray-200/50 dark:border-gray-800/50">
        <div className="flex gap-4 px-4 py-4 overflow-x-auto scrollbar-hide">
          {storiesFestivals.map((festival) => (
            <button
              key={festival.id}
              onClick={() => onSelectFestival(festival.id)}
              className="flex flex-col items-center gap-2 flex-shrink-0"
            >
              <div className={`w-16 h-16 rounded-full p-[3px] bg-gradient-to-br ${festival.color}`}>
                <div className="w-full h-full rounded-full bg-white dark:bg-black flex items-center justify-center text-2xl">
                  {festival.image}
                </div>
              </div>
              <span className="text-xs text-gray-600 dark:text-gray-400 w-16 text-center truncate">
                {festival.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Feed - Instagram post style cards */}
      <div className="pb-24">
        {/* Featured Hero - Full width like Instagram Reels preview */}
        {upcomingFestival && (
          <button
            onClick={() => onSelectFestival(upcomingFestival.id)}
            className="w-full text-left"
          >
            <div className={`relative aspect-[4/5] bg-gradient-to-br ${upcomingFestival.color} overflow-hidden`}>
              {/* Glassmorphic overlay pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0" style={{
                  backgroundImage: `radial-gradient(circle at 30% 20%, white 0%, transparent 50%), 
                                    radial-gradient(circle at 70% 80%, white 0%, transparent 40%)`
                }} />
              </div>
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
                <span className="text-sm font-semibold uppercase tracking-widest mb-4 bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full">
                  Coming Up
                </span>
                <div className="text-8xl mb-6">{upcomingFestival.image}</div>
                <h2 className="text-4xl font-black text-center mb-2">{upcomingFestival.name}</h2>
                {upcomingFestival.nameDevanagari && (
                  <p className="text-xl text-white/70 mb-4">{upcomingFestival.nameDevanagari}</p>
                )}
                <p className="text-white/80 text-center max-w-sm leading-relaxed">
                  {upcomingFestival.oneLiner}
                </p>
                <div className="mt-6 flex items-center gap-2 bg-white/20 backdrop-blur-sm px-5 py-2 rounded-full">
                  <span className="font-medium">Explore Story</span>
                  <ChevronRight size={18} />
                </div>
              </div>
            </div>
          </button>
        )}

        {/* Section Header */}
        <div className="px-4 py-6">
          <h2 className="text-xl font-bold text-black dark:text-white">All Festivals</h2>
          <p className="text-gray-500 text-sm">{personalizedFestivals.length} festivals to explore</p>
        </div>

        {/* Grid Feed - 2 column */}
        <div className="grid grid-cols-2 gap-[2px] px-[2px]">
          {feedFestivals.map((festival) => (
            <button
              key={festival.id}
              onClick={() => onSelectFestival(festival.id)}
              className="relative aspect-square overflow-hidden active:opacity-80 transition-opacity"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${festival.color}`}>
                {/* Subtle pattern */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: `radial-gradient(circle at 50% 50%, white 0%, transparent 60%)`
                }} />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                <span className="text-5xl mb-3">{festival.image}</span>
                <span className="font-bold text-center text-sm">{festival.name}</span>
                <span className="text-xs text-white/60 mt-1">{festival.dateRange}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
