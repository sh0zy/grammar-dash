import { FIELDS, QTYPES, QTYPE_LABEL } from '../types'
import { TopBar } from '../components/Shell'
import { FieldIcon, FormatIcon, Flame } from '../components/icons'
import { useProgress, recKey } from '../store/progress'

interface Props {
  onBack: () => void
}

interface Row {
  label: string
  icon: React.ReactNode
  attempts: number
  acc: number | null
  color: string
}

export default function Stats({ onBack }: Props) {
  const records = useProgress((s) => s.records)
  const bestStreak = useProgress((s) => s.bestStreak)
  const totalAnswered = useProgress((s) => s.totalAnswered)
  const totalCorrect = useProgress((s) => s.totalCorrect)
  const resetAll = useProgress((s) => s.resetAll)

  const overall = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0

  const fieldRows: Row[] = FIELDS.map((f) => {
    let a = 0
    let c = 0
    QTYPES.forEach((t) => {
      const r = records[recKey(f.id, t)]
      if (r) {
        a += r.attempts
        c += r.correct
      }
    })
    return {
      label: f.name,
      icon: <FieldIcon id={f.id} className="h-4 w-4" />,
      attempts: a,
      acc: a ? Math.round((c / a) * 100) : null,
      color: f.color,
    }
  })

  const formatRows: Row[] = QTYPES.map((t) => {
    let a = 0
    let c = 0
    FIELDS.forEach((f) => {
      const r = records[recKey(f.id, t)]
      if (r) {
        a += r.attempts
        c += r.correct
      }
    })
    return {
      label: QTYPE_LABEL[t],
      icon: <FormatIcon type={t} className="h-4 w-4" />,
      attempts: a,
      acc: a ? Math.round((c / a) * 100) : null,
      color: '#5A6275',
    }
  })

  const weakest = [...fieldRows].filter((r) => r.attempts > 0).sort((a, b) => (a.acc ?? 100) - (b.acc ?? 100))[0]

  return (
    <>
      <TopBar title="成績・苦手分析" kicker="Your progress" onBack={onBack} />
      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        {/* サマリー */}
        <div className="grid grid-cols-3 gap-2.5">
          <SummaryCard value={`${overall}%`} label="累計正答率" />
          <SummaryCard value={`${totalAnswered}`} label="解いた数" />
          <SummaryCard value={`${bestStreak}`} label="連続正解" icon={<Flame className="h-4 w-4 text-honey-500" strokeWidth={1.9} />} />
        </div>

        {totalAnswered === 0 && (
          <p className="rounded-4xl border border-line bg-card p-6 text-center font-jp text-sm text-ink-soft shadow-soft">
            まだ記録がありません。
            <br />
            問題を解くとここに苦手分野が表示されます。
          </p>
        )}

        {weakest && (
          <div className="overflow-hidden rounded-4xl border-2 border-coral-100 bg-coral-100/40 p-4">
            <p className="font-jp text-xs font-bold uppercase tracking-[0.15em] text-coral-500">Weakest</p>
            <p className="mt-1 flex items-center gap-2 font-jp text-xl font-black text-ink">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-card" style={{ color: weakest.color }}>
                {weakest.icon}
              </span>
              {weakest.label}
              <span className="font-display text-coral-500">{weakest.acc}%</span>
            </p>
            <p className="mt-1.5 font-jp text-xs text-ink-soft">テスト直前モードで重点的につぶそう。</p>
          </div>
        )}

        <Section title="分野別の正答率" rows={fieldRows} />
        <Section title="形式別の正答率" rows={formatRows} />

        {totalAnswered > 0 && (
          <button
            onClick={() => {
              if (confirm('すべての記録（正答率・復習リスト）を消去しますか？')) resetAll()
            }}
            className="w-full rounded-2xl border border-line py-3 font-jp text-sm font-bold text-ink-mute active:bg-paper-deep"
          >
            記録をリセット
          </button>
        )}
      </div>
    </>
  )
}

function SummaryCard({ value, label, icon }: { value: string; label: string; icon?: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-line bg-card py-3.5 text-center shadow-soft">
      <div className="flex items-center justify-center gap-1 font-display text-2xl font-black text-ink">
        {icon}
        {value}
      </div>
      <div className="mt-1 font-jp text-[11px] text-ink-mute">{label}</div>
    </div>
  )
}

function Section({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <div>
      <h2 className="mb-2.5 flex items-center gap-2 px-1 font-jp text-sm font-bold text-ink-soft">
        <span className="h-3.5 w-1 rounded-full bg-brand-500" />
        {title}
      </h2>
      <div className="space-y-3 rounded-4xl border border-line bg-card p-4 shadow-soft">
        {rows.map((r, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="flex w-24 shrink-0 items-center gap-1.5 font-jp text-sm font-medium text-ink">
              <span style={{ color: r.color }}>{r.icon}</span>
              <span className="truncate">{r.label}</span>
            </span>
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-paper-deep">
              {r.acc !== null && (
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${r.acc}%`,
                    background: r.acc >= 80 ? '#0FA277' : r.acc >= 50 ? '#F2A93B' : '#E8654F',
                  }}
                />
              )}
            </div>
            <span className="w-11 shrink-0 text-right font-display text-sm font-bold text-ink">
              {r.acc === null ? '—' : `${r.acc}%`}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
