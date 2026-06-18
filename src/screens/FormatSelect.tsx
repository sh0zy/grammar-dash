import type { FieldId, QType } from '../types'
import { QTYPES, QTYPE_LABEL, QTYPE_DESC, FIELD_MAP } from '../types'
import { TopBar } from '../components/Shell'
import { Dice, FormatIcon } from '../components/icons'
import { countBy, countByField } from '../data'
import { useProgress, recKey } from '../store/progress'

interface Props {
  field: FieldId | 'mixed'
  onBack: () => void
  onPick: (t: QType | 'mixed') => void
}

export default function FormatSelect({ field, onBack, onPick }: Props) {
  const records = useProgress((s) => s.records)
  const title = field === 'mixed' ? '全分野' : FIELD_MAP[field].name

  const accuracyFor = (t: QType): number | null => {
    if (field === 'mixed') return null
    const r = records[recKey(field, t)]
    if (!r || r.attempts === 0) return null
    return Math.round((r.correct / r.attempts) * 100)
  }

  return (
    <>
      <TopBar title={`${title}・形式をえらぶ`} kicker="Step 2 / 3" onBack={onBack} />
      <div className="stagger flex-1 space-y-3 overflow-y-auto p-4">
        <button
          onClick={() => onPick('mixed')}
          className="flex w-full items-center gap-3.5 rounded-4xl border-2 border-dashed border-ink/15 bg-paper-deep/60 p-4 text-left transition active:scale-[0.99]"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-paper">
            <Dice className="h-6 w-6" />
          </span>
          <span className="flex-1">
            <span className="block font-jp text-base font-bold text-ink">全形式ミックス</span>
            <span className="font-jp text-xs text-ink-mute">8形式からランダムに出題</span>
          </span>
          {field !== 'mixed' && (
            <span className="font-display text-sm font-bold text-ink-soft">{countByField(field)}</span>
          )}
        </button>

        {QTYPES.map((t) => {
          const acc = accuracyFor(t)
          const n = field === 'mixed' ? null : countBy(field, t)
          return (
            <button
              key={t}
              onClick={() => onPick(t)}
              className="flex w-full items-center gap-3.5 rounded-4xl border border-line bg-card p-4 text-left shadow-soft transition active:scale-[0.99]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-paper-deep text-ink">
                <FormatIcon type={t} className="h-6 w-6" />
              </span>
              <span className="flex-1">
                <span className="block font-jp text-base font-bold text-ink">{QTYPE_LABEL[t]}</span>
                <span className="block font-jp text-[11px] leading-tight text-ink-mute">{QTYPE_DESC[t]}</span>
              </span>
              <span className="flex flex-col items-end gap-0.5">
                {acc !== null && (
                  <span
                    className={`rounded-full px-2 py-0.5 font-display text-xs font-bold ${
                      acc >= 80 ? 'bg-brand-50 text-brand-600' : acc >= 50 ? 'bg-honey-100 text-honey-500' : 'bg-coral-100 text-coral-500'
                    }`}
                  >
                    {acc}%
                  </span>
                )}
                {n !== null && <span className="font-jp text-[11px] text-ink-mute">{n}問</span>}
              </span>
            </button>
          )
        })}
      </div>
    </>
  )
}
