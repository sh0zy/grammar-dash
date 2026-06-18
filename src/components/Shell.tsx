import type { ReactNode } from 'react'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-[460px] flex-col">
      {children}
    </div>
  )
}

export function TopBar({
  title,
  kicker,
  onBack,
  right,
}: {
  title: string
  kicker?: string
  onBack?: () => void
  right?: ReactNode
}) {
  return (
    <header className="sticky top-0 z-30 flex items-center gap-2 border-b border-line/70 bg-paper/80 px-3 py-3 backdrop-blur-md">
      {onBack && (
        <button
          onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink shadow-soft transition active:scale-90"
          aria-label="戻る"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
      <div className="flex-1 overflow-hidden">
        {kicker && <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-600">{kicker}</p>}
        <h1 className="truncate font-jp text-lg font-bold text-ink">{title}</h1>
      </div>
      {right}
    </header>
  )
}
