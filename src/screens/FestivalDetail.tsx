import { useState } from 'react'
import { getFestivalById } from '@/data/moreFestivals'
import { useFestival } from '@/context/FestivalContext'
import { ChevronLeft, Bell, BellOff, Heart } from 'lucide-react'
import { toast } from 'sonner'

interface FestivalDetailProps {
  festivalId: string
  onBack: () => void
}

const festivalScenes: Record<string, { emoji: string, title: string }[]> = {
  'diwali': [
    { emoji: '🏠✨', title: 'The Homecoming' },
    { emoji: '👑🌲', title: 'Prince in Exile' },
    { emoji: '😈👸', title: 'The Abduction' },
    { emoji: '🐵⚔️', title: 'The Great Battle' },
    { emoji: '🪔🎆', title: 'Festival of Lights' }
  ],
  'holi': [
    { emoji: '👦🙏', title: 'Young Prahlad' },
    { emoji: '😠👑', title: 'The Angry King' },
    { emoji: '🔥👧', title: 'Into the Fire' },
    { emoji: '✨🛡️', title: 'Faith Protects' },
    { emoji: '🎨🌈', title: 'Colors of Joy' }
  ],
  'navratri': [
    { emoji: '😈💪', title: 'The Demon King' },
    { emoji: '⚡🔱', title: 'Birth of Durga' },
    { emoji: '🦁⚔️', title: 'Nine Nights Battle' },
    { emoji: '👸🗡️', title: 'Victory!' },
    { emoji: '💃🎉', title: 'Dance Celebration' }
  ],
  'onam': [
    { emoji: '👑💛', title: 'King Mahabali' },
    { emoji: '👦🙏', title: 'Vamana Arrives' },
    { emoji: '🌍🦶', title: 'Three Steps' },
    { emoji: '👑🙇', title: 'Ultimate Sacrifice' },
    { emoji: '🌸🍽️', title: 'Welcome Home' }
  ],
  'ganesh-chaturthi': [
    { emoji: '👩🛁', title: 'Parvati Creates' },
    { emoji: '👦🚪', title: 'The Guard' },
    { emoji: '😤⚔️', title: 'The Confrontation' },
    { emoji: '🐘✨', title: 'New Beginning' },
    { emoji: '🎉🍬', title: 'Bappa Morya!' }
  ],
  'makar-sankranti': [
    { emoji: '☀️🌍', title: 'The Sun Turns' },
    { emoji: '🌾🙏', title: 'Harvest Time' },
    { emoji: '🪁🌤️', title: 'Kites Rise' },
    { emoji: '🍬🤝', title: 'Til-Gul Love' },
    { emoji: '🎊👨‍👩‍👧‍👦', title: 'Together' }
  ]
}

const defaultScenes = [
  { emoji: '📖✨', title: 'The Legend' },
  { emoji: '🙏🌟', title: 'Sacred Rituals' },
  { emoji: '👨‍👩‍👧‍👦💕', title: 'Family Bonds' },
  { emoji: '🍽️🎉', title: 'Feast & Joy' },
  { emoji: '✨🪔', title: 'Celebration' }
]

export default function FestivalDetail({ festivalId, onBack }: FestivalDetailProps) {
  const festival = getFestivalById(festivalId)
  const { storyMode, setStoryMode, hasReminder, addReminder, removeReminder } = useFestival()
  const [activeTab, setActiveTab] = useState<'story' | 'celebrate' | 'food'>('story')
  const [showReminderSheet, setShowReminderSheet] = useState(false)
  const [liked, setLiked] = useState(false)

  if (!festival) return null

  const scenes = festivalScenes[festivalId] || defaultScenes
  const storyParagraphs = (storyMode === 'full' ? festival.storyFull : festival.storyChildren).split('\n\n')
  const celebrationParagraphs = festival.howWeCelebrate.split('\n\n')

  const handleSetReminder = (timing: '1-week' | '3-days' | 'on-day') => {
    addReminder(festivalId, timing)
    setShowReminderSheet(false)
    toast.success('Reminder set!', { description: `We'll remind you about ${festival.name}` })
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Hero - Full Screen Immersive */}
      <div className={`relative h-[70vh] bg-gradient-to-br ${festival.color} overflow-hidden`}>
        {/* Animated background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-white/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 z-10 p-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-black/20 backdrop-blur-xl rounded-full flex items-center justify-center"
          >
            <ChevronLeft className="text-white" size={24} />
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => setLiked(!liked)}
              className="w-10 h-10 bg-black/20 backdrop-blur-xl rounded-full flex items-center justify-center"
            >
              <Heart className={`${liked ? 'fill-red-500 text-red-500' : 'text-white'}`} size={20} />
            </button>
            <button
              onClick={() => hasReminder(festivalId) ? removeReminder(festivalId) : setShowReminderSheet(true)}
              className="w-10 h-10 bg-black/20 backdrop-blur-xl rounded-full flex items-center justify-center"
            >
              {hasReminder(festivalId) ? (
                <BellOff className="text-white" size={20} />
              ) : (
                <Bell className="text-white" size={20} />
              )}
            </button>
          </div>
        </div>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-8">
          <div className="text-8xl mb-6 drop-shadow-2xl">{festival.image}</div>
          <h1 className="text-4xl font-black text-center mb-2">{festival.name}</h1>
          {festival.nameDevanagari && (
            <p className="text-xl text-white/70 mb-4">{festival.nameDevanagari}</p>
          )}
          <p className="text-sm text-white/60 mb-4">
            {festival.date2026 || festival.dateRange} · {festival.primaryStates[0]}
          </p>
          <p className="text-white/80 text-center max-w-sm leading-relaxed">
            {festival.oneLiner}
          </p>
        </div>

        {/* Curved bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="w-full h-8 fill-white dark:fill-black">
            <path d="M0,20 Q50,0 100,20 L100,20 L0,20 Z" />
          </svg>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="sticky top-0 z-20 bg-white dark:bg-black px-4 py-3 border-b border-gray-100 dark:border-gray-900">
        <div className="flex gap-6">
          {[
            { key: 'story', label: 'Story' },
            { key: 'celebrate', label: 'How to Celebrate' },
            { key: 'food', label: 'Food' }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`pb-2 text-sm font-semibold transition-all border-b-2 ${
                activeTab === tab.key
                  ? 'text-black dark:text-white border-black dark:border-white'
                  : 'text-gray-400 border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 pb-24">
        {/* STORY TAB */}
        {activeTab === 'story' && (
          <div>
            {/* Story Mode Toggle */}
            <div className="flex bg-gray-100 dark:bg-gray-900 rounded-xl p-1 mb-6">
              <button
                onClick={() => setStoryMode('full')}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                  storyMode === 'full'
                    ? 'bg-white dark:bg-gray-800 text-black dark:text-white shadow'
                    : 'text-gray-500'
                }`}
              >
                Full Story
              </button>
              <button
                onClick={() => setStoryMode('children')}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                  storyMode === 'children'
                    ? 'bg-white dark:bg-gray-800 text-black dark:text-white shadow'
                    : 'text-gray-500'
                }`}
              >
                👶 For Kids
              </button>
            </div>

            {/* Story Cards - Instagram Stories style */}
            <div className="space-y-6">
              {storyParagraphs.map((paragraph, i) => (
                <div key={i} className="relative">
                  {/* Scene Header */}
                  {i < scenes.length && (
                    <div className={`mb-4 p-6 rounded-3xl bg-gradient-to-br ${festival.color} text-white text-center`}>
                      <span className="text-5xl mb-3 block">{scenes[i].emoji}</span>
                      <span className="text-sm font-bold uppercase tracking-wider opacity-80">
                        {scenes[i].title}
                      </span>
                    </div>
                  )}
                  
                  {/* Story Text */}
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-[15px]">
                    {paragraph}
                  </p>
                </div>
              ))}
            </div>

            {/* Note */}
            <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
              <p className="text-gray-500 text-sm">
                💡 <strong>Note:</strong> This story is told in many ways across India. Your family's version may be different—and that's beautiful.
              </p>
            </div>
          </div>
        )}

        {/* CELEBRATE TAB */}
        {activeTab === 'celebrate' && (
          <div>
            {/* Celebration Cards */}
            <div className="space-y-6">
              {celebrationParagraphs.map((paragraph, i) => (
                <div key={i} className="flex gap-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${festival.color} flex items-center justify-center text-white text-xl flex-shrink-0`}>
                    {['🎊', '🪔', '💃', '🙏', '🎭'][i % 5]}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-[15px] flex-1">
                    {paragraph}
                  </p>
                </div>
              ))}
            </div>

            {/* Kids Activities */}
            <div className="mt-8">
              <h3 className="text-xl font-bold text-black dark:text-white mb-4">
                🧒 Fun for Kids
              </h3>
              <div className="space-y-3">
                {festival.whatKidsCanDo.map((activity, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl"
                  >
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${festival.color} flex items-center justify-center text-white text-sm font-bold`}>
                      {i + 1}
                    </div>
                    <span className="text-gray-700 dark:text-gray-300 text-sm">{activity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* FOOD TAB */}
        {activeTab === 'food' && (
          <div>
            <p className="text-gray-500 mb-6">Traditional dishes for {festival.name}</p>
            <div className="space-y-3">
              {festival.specialFoods.map((food, i) => {
                const [name, region] = food.split(' - ')
                return (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl"
                  >
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${festival.color} flex items-center justify-center text-2xl`}>
                      {['🍛', '🍬', '🥛', '🍚', '🥘', '🧁', '🍯', '🥗', '🫓'][i % 9]}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-black dark:text-white">{name}</p>
                      {region && <p className="text-orange-500 text-xs">📍 {region}</p>}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Reminder Bottom Sheet */}
      {showReminderSheet && (
        <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setShowReminderSheet(false)}>
          <div 
            className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-900 rounded-t-3xl p-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />
            <h3 className="text-xl font-bold text-black dark:text-white mb-6 text-center">
              Set Reminder
            </h3>
            <div className="space-y-3">
              {[
                { timing: '1-week' as const, label: '📅 1 week before' },
                { timing: '3-days' as const, label: '⏰ 3 days before' },
                { timing: 'on-day' as const, label: '🎉 On the day' }
              ].map(({ timing, label }) => (
                <button
                  key={timing}
                  onClick={() => handleSetReminder(timing)}
                  className="w-full p-4 bg-gray-100 dark:bg-gray-800 rounded-2xl text-left font-semibold text-black dark:text-white active:scale-[0.98] transition-transform"
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowReminderSheet(false)}
              className="w-full mt-4 p-4 text-gray-500 font-semibold"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
