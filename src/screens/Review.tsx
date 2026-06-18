import type { Session } from '../App'
import { QTYPE_LABEL, FIELD_MAP } from '../types'
import { TopBar } from '../components/Shell'
import { FieldIcon, Refresh } from '../components/icons'
import { useProgress } from '../store/progress'
import { questionsByIds } from '../data'

interface Props {
  onBack: () => void
  onStartSession: (s: Session) => void
}

export default function Review({ onBack, onStartSession }: Props) {
  const reviewIds = useProgress((s) => s.reviewIds)
  const removeFromReview = useProgress((s) => s.removeFromReview)
  const questions = questionsByIds(reviewIds)

  return (
    <>
      <TopBar title={`復習リスト`} kicker={`${questions.length} 問のまちがい`} onBack={onBack} />

      {questions.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-4xl bg-brand-50 text-brand-500">
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4 10-12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <p className="font-jp text-lg font-bold text-ink">まちがいはありません</p>
          <p className="font-jp text-sm text-ink-soft">
            問題をまちがえると自動でここに入り、
            <br />
            あとでまとめて復習できます。
          </p>
        </div>
      ) : (
        <>
          <div className="stagger flex-1 space-y-2.5 overflow-y-auto p-4">
            {questions.map((q) => {
              const fm = FIELD_MAP[q.field]
              const text = q.type === 'spell' ? (q.jp ?? q.prompt) : q.prompt
              return (
                <div key={q.id} className="rounded-3xl border border-line bg-card p-4 shadow-soft">
                  <div className="mb-2 flex items-center gap-1.5">
                    <span
                      className="flex items-center gap-1 rounded-full px-2.5 py-0.5 font-jp text-[11px] font-bold"
                      style={{ background: `${fm.color}14`, color: fm.color }}
                    >
                      <FieldIcon id={q.field} className="h-3.5 w-3.5" />
                      {fm.name}
                    </span>
                    <span className="rounded-full border border-line px-2.5 py-0.5 font-jp text-[11px] font-bold text-ink-mute">
                      {QTYPE_LABEL[q.type]}
                    </span>
                    <button
                      onClick={() => removeFromReview(q.id)}
                      className="ml-auto font-jp text-xs font-bold text-ink-mute active:text-brand-600"
                    >
                      解決✓
                    </button>
                  </div>
                  <p className="line-clamp-2 font-display text-[15px] font-medium text-ink">{text}</p>
                  <p className="mt-1.5 font-jp text-sm text-brand-700">
                    正解：<span className="font-display font-bold">{q.answer}</span>
                  </p>
                </div>
              )
            })}
          </div>

          <div className="safe-bottom sticky bottom-0 z-20 mx-auto w-full max-w-[460px] border-t border-line/70 bg-paper/90 p-3 backdrop-blur-md">
            <button
              onClick={() =>
                onStartSession({
                  questions: [...questions].sort(() => Math.random() - 0.5),
                  title: 'まちがい復習',
                  isReview: true,
                })
              }
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-ink py-4 font-jp text-lg font-bold text-paper shadow-ink transition active:scale-[0.98]"
            >
              <Refresh className="h-5 w-5" />
              {questions.length}問を再挑戦する
            </button>
          </div>
        </>
      )}
    </>
  )
}
