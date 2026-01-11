import { useState } from 'react'
import { allFestivals, indianStates, getFestivalsByState } from '@/data/moreFestivals'
import { Search, X } from 'lucide-react'

interface ExploreScreenProps {
  onSelectFestival: (festivalId: string) => void
}

export default function ExploreScreen({ onSelectFestival }: ExploreScreenProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'festivals' | 'states'>('festivals')
  const [selectedState, setSelectedState] = useState<string | null>(null)

  const filteredFestivals = allFestivals.filter(festival => {
    if (!searchQuery) return true
    const q = searchQuery.toLowerCase()
    return (
      festival.name.toLowerCase().includes(q) ||
      festival.alternateNames?.some(n => n.toLowerCase().includes(q)) ||
      festival.primaryStates.some(s => s.toLowerCase().includes(q))
    )
  })

  const stateFestivals = selectedState ? getFestivalsByState(selectedState) : []

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Header with Search */}
      <header className="sticky top-0 z-20 bg-white dark:bg-black px-4 pt-4 pb-2">
        <h1 className="text-2xl font-black text-black dark:text-white mb-4">Explore</h1>
        
        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search festivals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-10 py-3 bg-gray-100 dark:bg-gray-900 rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Tabs */}
        {!searchQuery && (
          <div className="flex gap-2">
            <button
              onClick={() => { setActiveTab('festivals'); setSelectedState(null); }}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeTab === 'festivals'
                  ? 'bg-black dark:bg-white text-white dark:text-black'
                  : 'bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400'
              }`}
            >
              Festivals
            </button>
            <button
              onClick={() => { setActiveTab('states'); setSelectedState(null); }}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeTab === 'states'
                  ? 'bg-black dark:bg-white text-white dark:text-black'
                  : 'bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400'
              }`}
            >
              By State
            </button>
          </div>
        )}
      </header>

      {/* Content */}
      <div className="pb-24">
        {/* Search Results or Festival Grid */}
        {(searchQuery || activeTab === 'festivals') && !selectedState && (
          <div className="grid grid-cols-3 gap-[2px] p-[2px]">
            {filteredFestivals.map((festival) => (
              <button
                key={festival.id}
                onClick={() => onSelectFestival(festival.id)}
                className="relative aspect-square overflow-hidden active:opacity-80"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${festival.color}`}>
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: `radial-gradient(circle at 50% 50%, white 0%, transparent 60%)`
                  }} />
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-2">
                  <span className="text-4xl mb-2">{festival.image}</span>
                  <span className="font-semibold text-xs text-center leading-tight">{festival.name}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* States List */}
        {!searchQuery && activeTab === 'states' && !selectedState && (
          <div className="px-4 py-2">
            <div className="grid grid-cols-2 gap-2">
              {indianStates.map(state => {
                const count = getFestivalsByState(state).length
                return (
                  <button
                    key={state}
                    onClick={() => setSelectedState(state)}
                    className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl text-left active:scale-[0.98] transition-transform"
                  >
                    <span className="font-semibold text-black dark:text-white text-sm">{state}</span>
                    <span className="block text-orange-500 text-xs mt-1">{count} festivals</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Selected State Festivals */}
        {selectedState && (
          <div className="px-4 py-2">
            <button
              onClick={() => setSelectedState(null)}
              className="text-orange-500 font-semibold text-sm mb-4 flex items-center gap-1"
            >
              ← Back to all states
            </button>
            <h2 className="text-2xl font-black text-black dark:text-white mb-4">{selectedState}</h2>
            <div className="grid grid-cols-2 gap-2">
              {stateFestivals.map(festival => (
                <button
                  key={festival.id}
                  onClick={() => onSelectFestival(festival.id)}
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden active:scale-[0.98] transition-transform"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${festival.color}`} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                    <span className="text-4xl mb-2">{festival.image}</span>
                    <span className="font-bold text-sm">{festival.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {searchQuery && filteredFestivals.length === 0 && (
          <div className="text-center py-16 px-4">
            <span className="text-6xl mb-4 block">🔍</span>
            <p className="text-gray-500">No festivals found for "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  )
}
