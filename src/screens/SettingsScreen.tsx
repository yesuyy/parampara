import { useFestival } from '@/context/FestivalContext'
import { indianStates, getFestivalById } from '@/data/moreFestivals'
import { useTheme } from 'next-themes'
import { useState } from 'react'
import { ChevronRight, X, Moon, Sun, Check } from 'lucide-react'

export default function SettingsScreen() {
  const { selectedStates, setSelectedStates, reminders, removeReminder } = useFestival()
  const { theme, setTheme } = useTheme()
  const [showStatesModal, setShowStatesModal] = useState(false)

  const toggleState = (state: string) => {
    setSelectedStates(
      selectedStates.includes(state)
        ? selectedStates.filter(s => s !== state)
        : [...selectedStates, state]
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Header */}
      <header className="px-4 pt-4 pb-2">
        <h1 className="text-2xl font-black text-black dark:text-white">Settings</h1>
      </header>

      <div className="px-4 py-4 pb-24">
        {/* State Preferences */}
        <section className="mb-8">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Your Regions</h2>
          <button
            onClick={() => setShowStatesModal(true)}
            className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl"
          >
            <div>
              <p className="font-semibold text-black dark:text-white">
                {selectedStates.length > 0 
                  ? `${selectedStates.length} states selected`
                  : 'No states selected'}
              </p>
              <p className="text-gray-500 text-sm">
                {selectedStates.length > 0 
                  ? selectedStates.slice(0, 2).join(', ') + (selectedStates.length > 2 ? '...' : '')
                  : 'Showing all festivals'}
              </p>
            </div>
            <ChevronRight className="text-gray-400" size={20} />
          </button>
        </section>

        {/* Appearance */}
        <section className="mb-8">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Appearance</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setTheme('light')}
              className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-2xl transition-all ${
                theme === 'light'
                  ? 'bg-black text-white'
                  : 'bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400'
              }`}
            >
              <Sun size={20} />
              <span className="font-semibold">Light</span>
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-2xl transition-all ${
                theme === 'dark'
                  ? 'bg-white text-black'
                  : 'bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400'
              }`}
            >
              <Moon size={20} />
              <span className="font-semibold">Dark</span>
            </button>
          </div>
        </section>

        {/* Reminders */}
        <section className="mb-8">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Reminders</h2>
          {reminders.length > 0 ? (
            <div className="space-y-2">
              {reminders.map(reminder => {
                const festival = getFestivalById(reminder.festivalId)
                if (!festival) return null
                return (
                  <div
                    key={reminder.festivalId}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{festival.image}</span>
                      <div>
                        <p className="font-semibold text-black dark:text-white text-sm">{festival.name}</p>
                        <p className="text-gray-500 text-xs">
                          {reminder.timing === '1-week' ? '1 week before' :
                           reminder.timing === '3-days' ? '3 days before' : 'On the day'}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeReminder(reminder.festivalId)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <X size={20} />
                    </button>
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="text-gray-500 text-sm p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
              No reminders set. Add them from festival pages.
            </p>
          )}
        </section>

        {/* About */}
        <section>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">About</h2>
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              <strong className="text-black dark:text-white">Parampara</strong> (परम्परा) means "tradition" in Sanskrit. 
              Built for Indian families everywhere who want to share their cultural heritage with the next generation.
            </p>
            <p className="text-gray-400 text-xs mt-4">Version 2.0 · Made with ❤️</p>
          </div>
        </section>
      </div>

      {/* States Modal */}
      {showStatesModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end">
          <div className="bg-white dark:bg-gray-900 w-full max-h-[85vh] rounded-t-3xl overflow-hidden">
            <div className="sticky top-0 bg-white dark:bg-gray-900 px-4 py-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
              <h2 className="text-xl font-bold text-black dark:text-white">Select States</h2>
              <button
                onClick={() => setShowStatesModal(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
              >
                <X size={24} className="text-gray-600" />
              </button>
            </div>
            <div className="overflow-y-auto max-h-[70vh] p-4">
              <div className="grid grid-cols-2 gap-2">
                {indianStates.map(state => {
                  const isSelected = selectedStates.includes(state)
                  return (
                    <button
                      key={state}
                      onClick={() => toggleState(state)}
                      className={`p-3 rounded-xl text-left text-sm font-medium transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-gradient-to-r from-orange-500 to-pink-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {state}
                      {isSelected && <Check size={16} />}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
