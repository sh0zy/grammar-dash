import { useMemo, useState } from 'react'
import type { Question } from '../types'
import { LETTERS, checkOrder, checkText, diffChars, shuffle } from '../lib/util'

interface AnswerProps {
  q: Question
  submitted: boolean
  onSubmit: (correct: boolean, userDisplay: string) => void
}

/** 形式ごとの解答UIをディスパッチ */
export default function AnswerArea(props: AnswerProps) {
  switch (props.q.type) {
    case 'mc4':
    case 'choice':
    case 'convo':
      return <ChoiceAnswer {...props} />
    case 'truefalse':
      return <TrueFalseAnswer {...props} />
    case 'order':
      return <OrderAnswer {...props} />
    case 'fill':
    case 'spell':
      return <TextAnswer {...props} single />
    case 'compose':
      return <TextAnswer {...props} />
  }
}

const PRIMARY_BTN =
  'w-full rounded-2xl bg-ink py-4 font-jp text-lg font-bold text-paper shadow-ink transition active:scale-[0.98] disabled:opacity-30 disabled:shadow-none'

/* ---------- 選択肢系（4択 / 選択 / 会話） ---------- */
function ChoiceAnswer({ q, submitted, onSubmit }: AnswerProps) {
  const [picked, setPicked] = useState<string | null>(null)
  const choices = useMemo(() => q.choices ?? [], [q.id])
  return (
    <div className="grid gap-2.5">
      {choices.map((c, i) => {
        const isAnswer = c === q.answer
        const isPicked = c === picked
        let cls = 'border-line bg-card text-ink shadow-soft active:scale-[0.98]'
        let badge = 'bg-paper-deep text-ink-soft'
        if (submitted) {
          if (isAnswer) {
            cls = 'border-brand-500 bg-brand-50 text-brand-700'
            badge = 'bg-brand-500 text-white'
          } else if (isPicked) {
            cls = 'border-coral-400 bg-coral-100 text-coral-500'
            badge = 'bg-coral-400 text-white'
          } else cls = 'border-line bg-card opacity-50'
        } else if (isPicked) {
          cls = 'border-ink bg-paper-deep'
          badge = 'bg-ink text-paper'
        }
        return (
          <button
            key={i}
            disabled={submitted}
            onClick={() => {
              if (submitted) return
              setPicked(c)
              onSubmit(c === q.answer, c)
            }}
            className={`flex items-center gap-3 rounded-2xl border-2 px-3.5 py-3.5 text-left transition ${cls}`}
          >
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-base font-bold transition ${badge}`}>
              {LETTERS[i] ?? i + 1}
            </span>
            <span className="flex-1 font-display text-[1.15rem] font-medium leading-snug">{c}</span>
            {submitted && isAnswer && <Tick />}
            {submitted && isPicked && !isAnswer && <Cross />}
          </button>
        )
      })}
    </div>
  )
}

/* ---------- 正誤問題 ---------- */
function TrueFalseAnswer({ q, submitted, onSubmit }: AnswerProps) {
  const [picked, setPicked] = useState<string | null>(null)
  const options = q.choices ?? ['正しい', '間違い']
  return (
    <div className="grid grid-cols-2 gap-3">
      {options.map((c) => {
        const isAnswer = c === q.answer
        const isPicked = c === picked
        const good = c === '正しい' || c === '○'
        let cls = 'border-line bg-card shadow-soft'
        if (submitted) {
          if (isAnswer) cls = 'border-brand-500 bg-brand-50 text-brand-700'
          else if (isPicked) cls = 'border-coral-400 bg-coral-100 text-coral-500'
          else cls = 'border-line bg-card opacity-50'
        } else if (isPicked) cls = 'border-ink bg-paper-deep'
        return (
          <button
            key={c}
            disabled={submitted}
            onClick={() => {
              if (submitted) return
              setPicked(c)
              onSubmit(c === q.answer, c)
            }}
            className={`flex flex-col items-center gap-1.5 rounded-3xl border-2 px-4 py-6 font-jp text-lg font-bold transition active:scale-[0.97] ${cls}`}
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-full text-2xl ${
                good ? 'bg-brand-100 text-brand-600' : 'bg-coral-100 text-coral-500'
              }`}
            >
              {good ? '◯' : '✕'}
            </span>
            {c}
          </button>
        )
      })}
    </div>
  )
}

/* ---------- 入力系（穴埋め / スペル / 英作文） ---------- */
function TextAnswer({ q, submitted, onSubmit, single }: AnswerProps & { single?: boolean }) {
  const [value, setValue] = useState('')
  const correct = submitted && checkText(q, value)

  const submit = () => {
    if (submitted || !value.trim()) return
    onSubmit(checkText(q, value), value.trim())
  }

  return (
    <div className="space-y-3">
      {single ? (
        <input
          autoFocus
          value={value}
          disabled={submitted}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="ここに入力"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className={`w-full rounded-2xl border-2 bg-card px-4 py-4 text-center text-2xl font-semibold tracking-wide text-ink outline-none transition placeholder:text-ink-mute/50 ${
            submitted
              ? correct
                ? 'border-brand-500 bg-brand-50 text-brand-700'
                : 'border-coral-400 bg-coral-100 text-coral-500'
              : 'border-line focus:border-ink shadow-soft'
          }`}
        />
      ) : (
        <textarea
          autoFocus
          value={value}
          disabled={submitted}
          onChange={(e) => setValue(e.target.value)}
          placeholder="英文を入力"
          rows={3}
          autoCapitalize="sentences"
          autoCorrect="off"
          spellCheck={false}
          className={`w-full resize-none rounded-2xl border-2 bg-card px-4 py-3 text-xl leading-relaxed text-ink outline-none transition placeholder:text-ink-mute/50 ${
            submitted
              ? correct
                ? 'border-brand-500 bg-brand-50'
                : 'border-honey-400 bg-honey-100'
              : 'border-line focus:border-ink shadow-soft'
          }`}
        />
      )}

      {/* スペル書きの文字差分 */}
      {submitted && q.type === 'spell' && !correct && (
        <div className="flex flex-wrap justify-center gap-1">
          {diffChars(q.answer, value).map((m, i) => (
            <span
              key={i}
              className={`flex h-10 w-8 items-center justify-center rounded-lg font-display text-lg font-bold ${
                m.ok ? 'bg-brand-100 text-brand-600' : 'bg-coral-100 text-coral-500'
              }`}
            >
              {m.ch}
            </span>
          ))}
        </div>
      )}

      {!submitted && (
        <button onClick={submit} disabled={!value.trim()} className={PRIMARY_BTN}>
          解答する
        </button>
      )}
    </div>
  )
}

/* ---------- 並び替え ---------- */
function OrderAnswer({ q, submitted, onSubmit }: AnswerProps) {
  const tokens = q.tokens ?? []
  const initial = useMemo(() => shuffle(tokens.map((t, i) => ({ t, i }))), [q.id])
  const [bank, setBank] = useState(initial)
  const [picked, setPicked] = useState<{ t: string; i: number }[]>([])
  const correct = submitted && checkOrder(tokens, picked.map((p) => p.t))

  const submit = () => {
    if (submitted || picked.length !== tokens.length) return
    onSubmit(checkOrder(tokens, picked.map((p) => p.t)), picked.map((p) => p.t).join(' '))
  }

  return (
    <div className="space-y-3">
      {/* 並べた答え */}
      <div
        className={`flex min-h-[4.5rem] flex-wrap content-start gap-2 rounded-2xl border-2 border-dashed p-3 transition ${
          submitted
            ? correct
              ? 'border-brand-500 bg-brand-50'
              : 'border-coral-400 bg-coral-100'
            : 'border-line bg-paper-deep/60'
        }`}
      >
        {picked.length === 0 && (
          <span className="self-center font-jp text-sm text-ink-mute">↓ 下の単語をタップして並べよう</span>
        )}
        {picked.map((p, idx) => (
          <button
            key={`${p.i}-${idx}`}
            disabled={submitted}
            onClick={() => {
              setPicked(picked.filter((_, k) => k !== idx))
              setBank([...bank, p])
            }}
            className="rounded-xl bg-ink px-3 py-2 font-display text-lg font-semibold text-paper shadow-soft transition active:scale-90"
          >
            {p.t}
          </button>
        ))}
      </div>

      {/* 単語バンク */}
      {!submitted && (
        <div className="flex flex-wrap gap-2">
          {bank.map((p, idx) => (
            <button
              key={`${p.i}-${idx}`}
              onClick={() => {
                setPicked([...picked, p])
                setBank(bank.filter((_, k) => k !== idx))
              }}
              className="rounded-xl border-2 border-line bg-card px-3 py-2 font-display text-lg font-semibold text-ink shadow-soft transition active:scale-90"
            >
              {p.t}
            </button>
          ))}
        </div>
      )}

      {!submitted && (
        <button onClick={submit} disabled={picked.length !== tokens.length} className={PRIMARY_BTN}>
          解答する
        </button>
      )}
    </div>
  )
}

function Tick() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" className="shrink-0 text-brand-600">
      <path d="M5 13l4 4 10-11" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}
function Cross() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" className="shrink-0 text-coral-500">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </svg>
  )
}
