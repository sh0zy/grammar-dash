import type { FieldId, QType } from '../types'
import { QTYPE_LABEL, FIELD_MAP } from '../types'
import { TopBar } from '../components/Shell'
import { selectQuestions } from '../data'

interface Props {
  field: FieldId | 'mixed'
  type: QType | 'mixed'
  onBack: () => void
  onPick: (c: number | 'all') => void
}

export default function CountSelect({ field, type, onBack, onPick }: Props) {
  const available = selectQuestions({ field, type, count: 'all' }).length
  const fLabel = field === 'mixed' ? '全分野' : FIELD_MAP[field].name
  const tLabel = type === 'mixed' ? '全形式' : QTYPE_LABEL[type]

  const options: (number | 'all')[] = [5, 10, 20, 'all']

  return (
    <>
      <TopBar title="出題数をえらぶ" kicker="Step 3 / 3" onBack={onBack} />
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-5 animate-rise rounded-4xl border border-line bg-card p-5 text-center shadow-soft">
          <p className="font-jp text-xs font-bold uppercase tracking-[0.15em] text-ink-mute">えらんだ条件</p>
          <p className="mt-1.5 font-jp text-xl font-black text-ink">
            {fLabel}・{tLabel}
          </p>
          <p className="mt-1 font-jp text-sm text-ink-soft">
            この条件に <span className="font-display font-bold text-brand-600">{available}</span> 問あります
          </p>
        </div>

        <div className="stagger grid grid-cols-2 gap-3">
          {options.map((o) => {
            const label = o === 'all' ? '全部' : `${o}`
            const sub =
              o === 'all'
                ? `${available}問をランダム`
                : available < (o as number)
                  ? `${available}問だけ出題`
                  : 'スキマ時間にぴったり'
            const disabled = available === 0
            return (
              <button
                key={String(o)}
                disabled={disabled}
                onClick={() => onPick(o)}
                className="rounded-4xl border border-line bg-card p-6 text-center shadow-soft transition active:scale-[0.97] disabled:opacity-40"
              >
                <span className="flex items-end justify-center gap-1 font-display font-black leading-none text-ink">
                  <span className="text-4xl">{label}</span>
                  {o !== 'all' && <span className="pb-1 font-jp text-base font-bold text-ink-soft">問</span>}
                </span>
                <span className="mt-2 block font-jp text-xs text-ink-mute">{sub}</span>
              </button>
            )
          })}
        </div>

        <p className="mt-6 text-center font-jp text-xs text-ink-mute">※ 問題は毎回シャッフルされます</p>
      </div>
    </>
  )
}
