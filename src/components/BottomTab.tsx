import { useProgress } from '../store/progress'

export type TabKey = 'home' | 'learn' | 'review' | 'stats'

const ICONS: Record<TabKey, JSX.Element> = {
  home: (
    <path d="M4 11.5 12 4l8 7.5M6 10v9h12v-9" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  ),
  learn: (
    <path d="M4 5.5C4 5 4.5 4.5 6 4.5s4 .8 6 1.6c2-.8 4.5-1.6 6-1.6s2 .5 2 1V18c0 .6-.5 1-2 1-1.6 0-4 .8-6 1.6-2-.8-4.4-1.6-6-1.6-1.5 0-2-.4-2-1V5.5ZM12 6v13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  ),
  review: (
    <path d="M5 12a7 7 0 1 1 2 4.9M5 12V8m0 4h4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  ),
  stats: (
    <path d="M5 19V5m0 14h14M9 19v-6m4 6V9m4 10v-9" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  ),
}

const TABS: { key: TabKey; label: string }[] = [
  { key: 'home', label: 'ホーム' },
  { key: 'learn', label: 'まなぶ' },
  { key: 'review', label: '復習' },
  { key: 'stats', label: '成績' },
]

export default function BottomTab({
  active,
  onNavigate,
}: {
  active: TabKey
  onNavigate: (k: TabKey) => void
}) {
  const reviewCount = useProgress((s) => s.reviewIds.length)

  return (
    <nav className="safe-bottom sticky bottom-0 z-30 mx-auto w-full max-w-[460px] border-t border-line/70 bg-paper/85 px-2 pt-1.5 backdrop-blur-md">
      <div className="flex items-stretch justify-around">
        {TABS.map((t) => {
          const on = active === t.key
          return (
            <button
              key={t.key}
              onClick={() => onNavigate(t.key)}
              className="relative flex flex-1 flex-col items-center gap-1 rounded-2xl py-1.5 transition active:scale-95"
            >
              <span
                className={`relative flex h-9 w-12 items-center justify-center rounded-2xl transition-all duration-200 ${
                  on ? 'bg-ink text-paper shadow-ink' : 'text-ink-mute'
                }`}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" className={on ? 'animate-tab-pop' : ''}>
                  {ICONS[t.key]}
                </svg>
                {t.key === 'review' && reviewCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-coral-400 px-1 text-[10px] font-bold text-white">
                    {reviewCount > 99 ? '99' : reviewCount}
                  </span>
                )}
              </span>
              <span className={`text-[11px] font-bold tracking-tight ${on ? 'text-ink' : 'text-ink-mute'}`}>
                {t.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
