import { useState } from 'react'
import { useFestival } from '@/context/FestivalContext'
import { indianStates } from '@/data/moreFestivals'
import { Check } from 'lucide-react'

interface OnboardingScreenProps {
  onComplete: () => void
}

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [step, setStep] = useState(0)
  const { selectedStates, setSelectedStates } = useFestival()

  const toggleState = (state: string) => {
    setSelectedStates(
      selectedStates.includes(state)
        ? selectedStates.filter(s => s !== state)
        : [...selectedStates, state]
    )
  }

  // Welcome Screen
  if (step === 0) {
    return (
      <div className="min-h-screen bg-black flex flex-col">
        {/* Full screen gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-pink-600 to-purple-700" />
        
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 opacity-50">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-400 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-500 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="relative flex-1 flex flex-col items-center justify-center px-8 text-white">
          {/* Logo */}
          <div className="mb-8">
            <div className="text-8xl mb-4">🪔</div>
          </div>
          
          {/* Title - Big and Bold */}
          <h1 className="text-5xl font-black tracking-tight mb-2 text-center">
            Parampara
          </h1>
          <p className="text-2xl font-light text-white/80 mb-2">परम्परा</p>
          <p className="text-lg text-white/60 text-center max-w-xs">
            Stories of festivals, for families everywhere
          </p>
        </div>
        
        {/* Bottom CTA */}
        <div className="relative px-6 pb-12">
          <button
            onClick={() => setStep(1)}
            className="w-full py-4 bg-white text-black font-bold text-lg rounded-2xl active:scale-[0.98] transition-transform"
          >
            Get Started
          </button>
          <p className="text-center text-white/40 text-xs mt-4">
            No account needed · Works offline
          </p>
        </div>
      </div>
    )
  }

  // State Selection Screen
  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col">
      {/* Header */}
      <div className="px-6 pt-16 pb-6">
        <h1 className="text-3xl font-black text-black dark:text-white mb-2">
          Where is your family from?
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          We'll show you relevant festivals first
        </p>
      </div>
      
      {/* Scrollable State Grid */}
      <div className="flex-1 overflow-y-auto px-4 pb-32">
        <div className="grid grid-cols-2 gap-2">
          {indianStates.map(state => {
            const isSelected = selectedStates.includes(state)
            return (
              <button
                key={state}
                onClick={() => toggleState(state)}
                className={`relative p-4 rounded-2xl text-left transition-all active:scale-[0.97] ${
                  isSelected 
                    ? 'bg-gradient-to-br from-orange-500 to-pink-600 text-white' 
                    : 'bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300'
                }`}
              >
                <span className="font-semibold text-sm">{state}</span>
                {isSelected && (
                  <div className="absolute top-3 right-3">
                    <Check size={18} strokeWidth={3} />
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>
      
      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white dark:from-black via-white/95 dark:via-black/95 to-transparent">
        <button
          onClick={onComplete}
          className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-bold text-lg rounded-2xl active:scale-[0.98] transition-transform"
        >
          {selectedStates.length > 0 
            ? `Continue with ${selectedStates.length} selected` 
            : 'Skip for now'}
        </button>
      </div>
    </div>
  )
}
