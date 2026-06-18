import type { FieldId } from '../types'
import { FIELDS } from '../types'
import { TopBar } from '../components/Shell'
import { Dice, FieldIcon } from '../components/icons'
import { countByField, ALL } from '../data'

interface Props {
  onBack: () => void
  onPick: (f: FieldId | 'mixed') => void
}

export default function FieldSelect({ onBack, onPick }: Props) {
  return (
    <>
      <TopBar title="分野をえらぶ" kicker="Step 1 / 3" onBack={onBack} />
      <div className="stagger flex-1 space-y-3 overflow-y-auto p-4">
        {FIELDS.map((f) => (
          <button
            key={f.id}
            onClick={() => onPick(f.id)}
            className="flex w-full items-center gap-4 rounded-4xl border border-line bg-card p-4 text-left shadow-soft transition active:scale-[0.99]"
          >
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-3xl"
              style={{ background: `${f.color}16`, color: f.color }}
            >
              <FieldIcon id={f.id} className="h-7 w-7" />
            </span>
            <span className="flex-1">
              <span className="block font-jp text-lg font-bold text-ink">{f.name}</span>
              <span className="block font-jp text-xs leading-tight text-ink-mute">{f.desc}</span>
              <span className="mt-1 inline-block font-display text-xs font-bold" style={{ color: f.color }}>
                {countByField(f.id)} questions
              </span>
            </span>
            <Chevron />
          </button>
        ))}

        <button
          onClick={() => onPick('mixed')}
          className="flex w-full items-center gap-4 rounded-4xl border-2 border-dashed border-ink/15 bg-paper-deep/60 p-4 text-left transition active:scale-[0.99]"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-3xl bg-ink text-paper">
            <Dice className="h-7 w-7" />
          </span>
          <span className="flex-1">
            <span className="block font-jp text-lg font-bold text-ink">全分野ミックス</span>
            <span className="block font-jp text-xs text-ink-mute">ぜんぶの分野からランダム</span>
            <span className="mt-1 inline-block font-display text-xs font-bold text-ink-soft">{ALL.length} questions</span>
          </span>
          <Chevron />
        </button>
      </div>
    </>
  )
}

function Chevron() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0 text-ink-mute">
      <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
