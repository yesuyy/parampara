import { useState } from 'react'
import { allFestivals } from '@/data/moreFestivals'
import { useFestival } from '@/context/FestivalContext'
import { ChevronRight } from 'lucide-react'

interface CalendarScreenProps {
  onSelectFestival: (festivalId: string) => void
}

const months = [
  { name: 'Jan', full: 'January', festivals: ['pongal', 'makar-sankranti'] },
  { name: 'Feb', full: 'February', festivals: [] },
  { name: 'Mar', full: 'March', festivals: ['holi', 'ugadi'] },
  { name: 'Apr', full: 'April', festivals: ['baisakhi', 'bihu'] },
  { name: 'May', full: 'May', festivals: [] },
  { name: 'Jun', full: 'June', festivals: [] },
  { name: 'Jul', full: 'July', festivals: [] },
  { name: 'Aug', full: 'August', festivals: ['raksha-bandhan', 'janmashtami', 'onam', 'ganesh-chaturthi'] },
  { name: 'Sep', full: 'September', festivals: ['navratri'] },
  { name: 'Oct', full: 'October', festivals: ['dussehra', 'diwali'] },
  { name: 'Nov', full: 'November', festivals: [] },
  { name: 'Dec', full: 'December', festivals: [] }
]

export default function CalendarScreen({ onSelectFestival }: CalendarScreenProps) {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())
  const { hasReminder } = useFestival()

  const currentMonthData = months[selectedMonth]
  const currentMonthFestivals = allFestivals.filter(f => 
    currentMonthData.festivals.includes(f.id)
  )

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50">
        <div className="px-4 py-4">
          <h1 className="text-2xl font-black text-black dark:text-white">Calendar</h1>
        </div>
        
        {/* Month Selector - Horizontal scroll */}
        <div className="flex overflow-x-auto scrollbar-hide px-2 pb-3 gap-1">
          {months.map((month, index) => {
            const hasFestivals = month.festivals.length > 0
            const isSelected = selectedMonth === index
            return (
              <button
                key={month.name}
                onClick={() => setSelectedMonth(index)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-black dark:bg-white text-white dark:text-black'
                    : hasFestivals
                    ? 'bg-gray-100 dark:bg-gray-900 text-black dark:text-white'
                    : 'text-gray-400'
                }`}
              >
                {month.name}
                {hasFestivals && !isSelected && (
                  <span className="ml-1 w-1.5 h-1.5 inline-block rounded-full bg-orange-500" />
                )}
              </button>
            )
          })}
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-6 pb-24">
        <h2 className="text-3xl font-black text-black dark:text-white mb-2">
          {currentMonthData.full}
        </h2>
        <p className="text-gray-500 mb-6">
          {currentMonthFestivals.length} {currentMonthFestivals.length === 1 ? 'festival' : 'festivals'}
        </p>

        {currentMonthFestivals.length > 0 ? (
          <div className="space-y-3">
            {currentMonthFestivals.map(festival => (
              <button
                key={festival.id}
                onClick={() => onSelectFestival(festival.id)}
                className="w-full flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl active:scale-[0.98] transition-transform"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${festival.color} flex items-center justify-center text-3xl`}>
                  {festival.image}
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-bold text-black dark:text-white">{festival.name}</h3>
                  <p className="text-gray-500 text-sm">{festival.date2026 || festival.dateRange}</p>
                </div>
                {hasReminder(festival.id) && <span>🔔</span>}
                <ChevronRight className="text-gray-400" size={20} />
              </button>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <span className="text-6xl mb-4 block">📅</span>
            <p className="text-gray-500">No festivals this month</p>
          </div>
        )}
      </div>
    </div>
  )
}
