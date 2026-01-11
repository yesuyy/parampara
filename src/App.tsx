import { useState } from 'react'
import { ThemeProvider } from 'next-themes'
import { Toaster } from '@/components/ui/sonner'
import { Home, Calendar, Search, User } from 'lucide-react'
import HomeScreen from '@/screens/HomeScreen'
import CalendarScreen from '@/screens/CalendarScreen'
import ExploreScreen from '@/screens/ExploreScreen'
import SettingsScreen from '@/screens/SettingsScreen'
import FestivalDetail from '@/screens/FestivalDetail'
import OnboardingScreen from '@/screens/OnboardingScreen'
import { FestivalProvider, useFestival } from '@/context/FestivalContext'

function AppContent() {
  const [activeTab, setActiveTab] = useState<'home' | 'calendar' | 'explore' | 'settings'>('home')
  const [selectedFestival, setSelectedFestival] = useState<string | null>(null)
  const { hasOnboarded, setHasOnboarded } = useFestival()

  if (!hasOnboarded) {
    return <OnboardingScreen onComplete={() => setHasOnboarded(true)} />
  }

  if (selectedFestival) {
    return (
      <FestivalDetail 
        festivalId={selectedFestival} 
        onBack={() => setSelectedFestival(null)} 
      />
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col">
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        {activeTab === 'home' && <HomeScreen onSelectFestival={setSelectedFestival} />}
        {activeTab === 'calendar' && <CalendarScreen onSelectFestival={setSelectedFestival} />}
        {activeTab === 'explore' && <ExploreScreen onSelectFestival={setSelectedFestival} />}
        {activeTab === 'settings' && <SettingsScreen />}
      </main>

      {/* Bottom Navigation - Instagram style */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-800/50">
        <div className="max-w-lg mx-auto flex justify-around items-center py-3 px-6">
          <NavItem 
            icon={<Home size={26} />} 
            active={activeTab === 'home'} 
            onClick={() => setActiveTab('home')} 
          />
          <NavItem 
            icon={<Search size={26} />} 
            active={activeTab === 'explore'} 
            onClick={() => setActiveTab('explore')} 
          />
          <NavItem 
            icon={<Calendar size={26} />} 
            active={activeTab === 'calendar'} 
            onClick={() => setActiveTab('calendar')} 
          />
          <NavItem 
            icon={<User size={26} />} 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')} 
          />
        </div>
      </nav>
    </div>
  )
}

function NavItem({ 
  icon, 
  active, 
  onClick 
}: { 
  icon: React.ReactNode
  active: boolean
  onClick: () => void 
}) {
  return (
    <button 
      onClick={onClick}
      className={`p-2 transition-all ${
        active 
          ? 'text-black dark:text-white' 
          : 'text-gray-400'
      }`}
    >
      {icon}
    </button>
  )
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <FestivalProvider>
        <AppContent />
        <Toaster position="top-center" />
      </FestivalProvider>
    </ThemeProvider>
  )
}

export default App
