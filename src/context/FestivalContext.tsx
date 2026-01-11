import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

interface Reminder {
  festivalId: string
  timing: '1-week' | '3-days' | 'on-day'
  enabled: boolean
}

interface FestivalContextType {
  hasOnboarded: boolean
  setHasOnboarded: (value: boolean) => void
  selectedStates: string[]
  setSelectedStates: (states: string[]) => void
  reminders: Reminder[]
  addReminder: (festivalId: string, timing: '1-week' | '3-days' | 'on-day') => void
  removeReminder: (festivalId: string) => void
  hasReminder: (festivalId: string) => boolean
  storyMode: 'full' | 'children'
  setStoryMode: (mode: 'full' | 'children') => void
}

const FestivalContext = createContext<FestivalContextType | undefined>(undefined)

export function FestivalProvider({ children }: { children: ReactNode }) {
  const [hasOnboarded, setHasOnboarded] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('parampara_onboarded') === 'true'
    }
    return false
  })

  const [selectedStates, setSelectedStates] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('parampara_states')
      return saved ? JSON.parse(saved) : []
    }
    return []
  })

  const [reminders, setReminders] = useState<Reminder[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('parampara_reminders')
      return saved ? JSON.parse(saved) : []
    }
    return []
  })

  const [storyMode, setStoryMode] = useState<'full' | 'children'>('full')

  useEffect(() => {
    localStorage.setItem('parampara_onboarded', String(hasOnboarded))
  }, [hasOnboarded])

  useEffect(() => {
    localStorage.setItem('parampara_states', JSON.stringify(selectedStates))
  }, [selectedStates])

  useEffect(() => {
    localStorage.setItem('parampara_reminders', JSON.stringify(reminders))
  }, [reminders])

  const addReminder = (festivalId: string, timing: '1-week' | '3-days' | 'on-day') => {
    setReminders(prev => {
      const filtered = prev.filter(r => r.festivalId !== festivalId)
      return [...filtered, { festivalId, timing, enabled: true }]
    })
  }

  const removeReminder = (festivalId: string) => {
    setReminders(prev => prev.filter(r => r.festivalId !== festivalId))
  }

  const hasReminder = (festivalId: string) => {
    return reminders.some(r => r.festivalId === festivalId && r.enabled)
  }

  return (
    <FestivalContext.Provider value={{
      hasOnboarded,
      setHasOnboarded,
      selectedStates,
      setSelectedStates,
      reminders,
      addReminder,
      removeReminder,
      hasReminder,
      storyMode,
      setStoryMode
    }}>
      {children}
    </FestivalContext.Provider>
  )
}

export function useFestival() {
  const context = useContext(FestivalContext)
  if (context === undefined) {
    throw new Error('useFestival must be used within a FestivalProvider')
  }
  return context
}
