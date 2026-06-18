import { useEffect, useState } from 'react'
import type { Session } from '../App'
import type { Question } from '../types'
import { QTYPE_LABEL, FIELD_MAP } from '../types'
import { TopBar } from '../components/Shell'
import PromptView from '../components/PromptView'
import AnswerArea from '../components/Answers'
import { Bulb, FieldIcon, Flame } from '../components/icons'
import { playSound } from '../lib/sound'
import { useProgress, updateBestStreak } from '../store/progress'

interface Props {
  session: Session
  onHome: () => void
  onRetry: () => void
}

export default function Quiz({ session, onHome, onRetry }: Props) {
  const questions = session.questions
  const record = useProgress((s) => s.record)
  const finishSession = useProgress((s) => s.finishSession)

  const [idx, setIdx] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [lastCorrect, setLastCorrect] = useState(false)
  const [userAns, setUserAns] = useState('')
  const [runStreak, setRunStreak] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [celebrate, setCelebrate] = useState(0)
  const [done, setDone] = useState(false)

  if (questions.length === 0) {
    return (
      <>
        <TopBar title={session.title} onBack={onHome} />
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-paper-deep text-ink-soft">
            <FieldIcon id="general" className="h-8 w-8" />
          </span>
          <p className="font-jp text-lg font-medium text-ink-soft">
            この条件の問題はまだありません。
            <br />
            別の分野・形式を選んでみよう。
          </p>
          <button onClick={onHome} className="rounded-full bg-ink px-8 py-3 font-jp font-bold text-paper shadow-ink">
            ホームへ
          </button>
        </div>
      </>
    )
  }

  const q = questions[idx]

  const handleSubmit = (correct: boolean, display: string) => {
    void playSound(correct ? 'correct' : 'wrong')
    setSubmitted(true)
    setLastCorrect(correct)
    setUserAns(display)
    record(q, correct)
    if (correct) {
      const ns = runStreak + 1
      setRunStreak(ns)
      updateBestStreak(ns)
      setCorrectCount((c) => c + 1)
      setCelebrate((n) => n + 1)
    } else {
      setRunStreak(0)
    }
  }

  const next = () => {
    if (idx + 1 < questions.length) {
      void playSound('next')
      setIdx(idx + 1)
      setSubmitted(false)
      setUserAns('')
    } else {
      void playSound('complete')
      finishSession({
        date: Date.now(),
        field: session.isReview ? 'mixed' : q.field,
        type: 'mixed',
        total: questions.length,
        correct: correctCount,
      })
      setDone(true)
    }
  }

  if (done) {
    return (
      <ResultScreen
        total={questions.length}
        correct={correctCount}
        onHome={onHome}
        onRetry={() => {
          setIdx(0)
          setSubmitted(false)
          setCorrectCount(0)
          setRunStreak(0)
          setDone(false)
          onRetry()
        }}
      />
    )
  }

  const progress = ((idx + (submitted ? 1 : 0)) / questions.length) * 100
  const accuracy = idx > 0 ? Math.round((correctCount / idx) * 100) : 100
  const fm = FIELD_MAP[q.field]

  return (
    <>
      <TopBar
        title={`${idx + 1} / ${questions.length} 問`}
        kicker={session.title}
        onBack={onHome}
        right={
          <div className="flex items-center gap-1.5 pr-1 text-xs">
            {runStreak >= 2 && (
              <span className="flex items-center gap-1 rounded-full bg-honey-100 px-2 py-1 font-bold text-honey-500">
                <Flame className="h-3.5 w-3.5" strokeWidth={1.9} />
                {runStreak}
              </span>
            )}
            <span className="rounded-full border border-line bg-card px-2.5 py-1 font-display font-bold text-ink">
              {accuracy}%
            </span>
          </div>
        }
      />

      {/* 進捗バー：マーカーストローク */}
      <div className="px-4 pt-3">
        <div className="h-2 w-full overflow-hidden rounded-full bg-paper-deep">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-32 pt-4">
        {/* 問題カード */}
        <div key={q.id} className="animate-rise rounded-4xl border border-line bg-card p-5 shadow-soft">
          <div className="mb-3.5 flex items-center gap-2">
            <span
              className="flex items-center gap-1.5 rounded-full px-3 py-1 font-jp text-xs font-bold"
              style={{ background: `${fm.color}14`, color: fm.color }}
            >
              <FieldIcon id={q.field} className="h-4 w-4" />
              {fm.name}
            </span>
            <span className="rounded-full border border-line px-3 py-1 font-jp text-xs font-bold text-ink-mute">
              {QTYPE_LABEL[q.type]}
            </span>
          </div>

          {q.jp && (
            <p className="mb-3 font-jp text-[15px] font-medium leading-relaxed text-ink-soft">
              {q.type === 'spell' ? '' : q.jp}
              {q.type === 'spell' && (
                <span className="mark mark-mint mark-draw font-bold text-ink">意味：{q.jp}</span>
              )}
            </p>
          )}
          <PromptView prompt={q.prompt} />
        </div>

        {/* 解答 */}
        <AnswerArea key={q.id} q={q} submitted={submitted} onSubmit={handleSubmit} />

        {/* 解説 */}
        {submitted && <Feedback q={q} correct={lastCorrect} userAns={userAns} />}
      </div>

      {/* 次へ */}
      {submitted && (
        <div className="safe-bottom fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-[460px] border-t border-line/70 bg-paper/90 p-3 backdrop-blur-md">
          <button
            onClick={next}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-ink py-4 font-jp text-lg font-bold text-paper shadow-ink transition active:scale-[0.98]"
          >
            {idx + 1 < questions.length ? '次の問題へ' : '結果を見る'}
            <span className="text-xl">→</span>
          </button>
        </div>
      )}

      {celebrate > 0 && <Celebrate key={celebrate} />}
    </>
  )
}

/* ---------- 正解アニメ：リングパルス＋チェック＋火花 ---------- */
function Celebrate() {
  const [show, setShow] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 800)
    return () => clearTimeout(t)
  }, [])
  if (!show) return null
  const sparks = [
    { x: -34, d: 0 },
    { x: -14, d: 0.05 },
    { x: 12, d: 0.1 },
    { x: 32, d: 0.04 },
  ]
  return (
    <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center">
      <div className="relative">
        <span className="absolute inset-0 m-auto h-24 w-24 animate-ring-pulse rounded-full border-4 border-brand-400" />
        <div className="animate-pop-in flex h-24 w-24 items-center justify-center rounded-full bg-brand-500 shadow-ink">
          <svg viewBox="0 0 52 52" className="h-14 w-14">
            <path
              d="M14 27 l8 8 l16 -18"
              fill="none"
              stroke="white"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="52"
              className="animate-check-draw"
            />
          </svg>
        </div>
        {sparks.map((s, i) => (
          <span
            key={i}
            className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-honey-400 animate-spark"
            style={{ marginLeft: s.x, animationDelay: `${s.d}s` }}
          />
        ))}
      </div>
    </div>
  )
}

/* ---------- 解説 ---------- */
function Feedback({ q, correct, userAns }: { q: Question; correct: boolean; userAns: string }) {
  return (
    <div
      className={`animate-rise-sm space-y-3 rounded-4xl border-2 p-4 ${
        correct ? 'border-brand-100 bg-brand-50/70' : 'border-coral-100 bg-coral-100/40'
      }`}
    >
      <div className="flex items-center gap-2 font-jp text-lg font-bold">
        {correct ? (
          <span className="text-brand-600">正解！ いいね</span>
        ) : (
          <span className="text-coral-500">おしい！ 復習リストに追加</span>
        )}
      </div>

      {!correct && (
        <div className="space-y-1 font-jp text-[15px]">
          {q.type !== 'truefalse' && (
            <p className="text-ink-mute">
              あなた：<span className="font-display font-semibold text-coral-500">{userAns || '（無回答）'}</span>
            </p>
          )}
          <p className="text-ink-soft">
            正解：<span className="font-display font-bold text-brand-700">{q.answer}</span>
          </p>
          {q.correction && (
            <p className="text-ink-soft">
              正しい文：<span className="font-display font-bold text-brand-700">{q.correction}</span>
            </p>
          )}
        </div>
      )}

      {correct && (q.type === 'compose' || q.type === 'order') && (
        <p className="font-jp text-[15px] text-ink-soft">
          模範解答：<span className="font-display font-bold text-brand-700">{q.answer}</span>
        </p>
      )}

      <div className="space-y-2 rounded-3xl bg-card/80 p-3.5 font-jp text-[15px] leading-relaxed text-ink">
        <p>
          <span className="mr-1.5 rounded-md bg-ink px-1.5 py-0.5 text-xs font-bold text-paper">解説</span>
          {q.explanation}
        </p>
        <p className="flex items-start gap-2 rounded-2xl bg-honey-100 px-3 py-2.5 font-bold">
          <Bulb className="mt-0.5 h-4 w-4 shrink-0 text-honey-500" strokeWidth={1.9} />
          <span className="text-ink">{q.point}</span>
        </p>
      </div>
    </div>
  )
}

/* ---------- 結果 ---------- */
function ResultScreen({
  total,
  correct,
  onHome,
  onRetry,
}: {
  total: number
  correct: number
  onHome: () => void
  onRetry: () => void
}) {
  const pct = Math.round((correct / total) * 100)
  const msg =
    pct === 100
      ? '満点！完璧です'
      : pct >= 80
        ? 'すばらしい！この調子'
        : pct >= 50
          ? 'いい感じ。復習で伸びる'
          : '復習リストで弱点をつぶそう'
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-7 p-8 text-center">
      <div className="relative">
        <span className="absolute inset-0 m-auto h-44 w-44 animate-ring-pulse rounded-full border-4 border-brand-400" />
        <div className="animate-pop-in flex h-44 w-44 flex-col items-center justify-center rounded-full bg-ink text-paper shadow-ink">
          <span className="font-display text-6xl font-black leading-none">{pct}</span>
          <span className="font-display text-lg">%</span>
          <span className="mt-1 font-jp text-sm font-medium text-paper/70">
            {correct} / {total} 問正解
          </span>
        </div>
      </div>
      <p className="font-jp text-xl font-bold text-ink">{msg}</p>
      <div className="flex w-full max-w-xs flex-col gap-3">
        <button
          onClick={onRetry}
          className="w-full rounded-2xl bg-ink py-4 font-jp text-lg font-bold text-paper shadow-ink active:scale-[0.98]"
        >
          もう一度
        </button>
        <button
          onClick={onHome}
          className="w-full rounded-2xl border border-line bg-card py-4 font-jp text-lg font-bold text-ink shadow-soft active:scale-[0.98]"
        >
          ホームへ
        </button>
      </div>
    </div>
  )
}
