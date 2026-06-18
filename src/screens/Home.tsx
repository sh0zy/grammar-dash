import type { Session } from '../App'
import type { FieldId } from '../types'
import { FIELDS } from '../types'
import { useProgress } from '../store/progress'
import { buildExam, buildRecommend } from '../lib/sessions'
import { ALL } from '../data'
import { Bookmark, Chart, Dice, FieldIcon, Flame, Refresh, Target } from '../components/icons'

interface Props {
  onChooseField: (f: FieldId | 'mixed') => void
  onStartSession: (s: Session) => void
  onReview: () => void
  onStats: () => void
}

export default function Home({ onChooseField, onStartSession, onReview, onStats }: Props) {
  const reviewCount = useProgress((s) => s.reviewIds.length)
  const totalAnswered = useProgress((s) => s.totalAnswered)
  const totalCorrect = useProgress((s) => s.totalCorrect)
  const bestStreak = useProgress((s) => s.bestStreak)
  const acc = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0

  return (
    <div className="flex-1 overflow-y-auto">
      {/* ヒーロー */}
      <div className="px-5 pt-9">
        <p className="font-jp text-[11px] font-bold uppercase tracking-[0.22em] text-brand-600">
          高校英文法・定期テスト直前
        </p>
        <h1 className="mt-1 font-jp text-[2.4rem] font-black leading-none tracking-tight text-ink">
          文法ダッシュ
        </h1>
        <p className="mt-2.5 font-display text-lg italic text-ink-soft">
          <span className="mark mark-draw">Highlight</span>, drill, pass.
        </p>

        {/* 成績バンド */}
        <div className="stagger mt-5 grid grid-cols-3 gap-2.5">
          <Stat value={`${acc}%`} label="累計正答率" />
          <Stat value={`${bestStreak}`} label="連続正解" icon={<Flame className="h-3.5 w-3.5 text-honey-500" strokeWidth={1.9} />} />
          <Stat value={`${ALL.length}`} label="収録問題" />
        </div>
      </div>

      <div className="stagger space-y-5 p-5 pt-6">
        {/* テスト直前モード */}
        <button
          onClick={() => onStartSession(buildExam())}
          className="group relative w-full overflow-hidden rounded-5xl bg-ink p-6 text-left text-paper shadow-ink transition active:scale-[0.99]"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="font-jp text-[11px] font-bold uppercase tracking-[0.2em] text-honey-200">
                Exam Mode
              </span>
              <span className="mt-1.5 block font-jp text-2xl font-black">テスト直前モード</span>
              <span className="mt-1 block font-jp text-sm text-paper/65">苦手＆まちがいを10問で総点検</span>
            </div>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-3xl bg-paper/10 text-honey-200 transition group-active:scale-90">
              <Target className="h-7 w-7" />
            </span>
          </div>
        </button>

        {/* おすすめ＆復習 */}
        <div className="grid grid-cols-2 gap-3">
          <Tile
            onClick={() => onStartSession(buildRecommend())}
            icon={<Bookmark className="h-5 w-5" />}
            tint="#0FA277"
            title="今日のおすすめ"
            sub={reviewCount > 0 ? `まちがい${reviewCount}問` : 'ミックス5問'}
          />
          <Tile
            onClick={onReview}
            icon={<Refresh className="h-5 w-5" />}
            tint="#E8654F"
            title="復習リスト"
            sub="まちがいだけ"
            badge={reviewCount > 0 ? reviewCount : undefined}
          />
        </div>

        {/* 分野 */}
        <div>
          <SectionLabel>文法分野からえらぶ</SectionLabel>
          <div className="grid grid-cols-2 gap-3">
            {FIELDS.map((f) => (
              <button
                key={f.id}
                onClick={() => onChooseField(f.id)}
                className="group rounded-4xl border border-line bg-card p-4 text-left shadow-soft transition active:scale-[0.98]"
              >
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-2xl transition group-active:scale-90"
                  style={{ background: `${f.color}14`, color: f.color }}
                >
                  <FieldIcon id={f.id} className="h-6 w-6" />
                </span>
                <span className="mt-2.5 block font-jp text-[1.05rem] font-bold text-ink">{f.name}</span>
                <span className="mt-0.5 block font-jp text-[11px] leading-tight text-ink-mute">{f.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ランダム＆成績 */}
        <div className="grid grid-cols-2 gap-3">
          <Tile onClick={() => onChooseField('mixed')} icon={<Dice className="h-5 w-5" />} tint="#3D6AA6" title="ランダム出題" sub="全分野ミックス" flat />
          <Tile onClick={onStats} icon={<Chart className="h-5 w-5" />} tint="#7A5EA6" title="成績・苦手分析" sub="分野別の正答率" flat />
        </div>
      </div>
    </div>
  )
}

function Stat({ value, label, icon }: { value: string; label: string; icon?: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-line bg-card py-3 text-center shadow-soft">
      <div className="flex items-center justify-center gap-1 font-display text-2xl font-black leading-none text-ink">
        {icon}
        {value}
      </div>
      <div className="mt-1 font-jp text-[11px] text-ink-mute">{label}</div>
    </div>
  )
}

function Tile({
  onClick,
  icon,
  tint,
  title,
  sub,
  badge,
  flat,
}: {
  onClick: () => void
  icon: React.ReactNode
  tint: string
  title: string
  sub: string
  badge?: number
  flat?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={`relative rounded-4xl border border-line p-4 text-left transition active:scale-[0.98] ${
        flat ? 'bg-paper-deep/70' : 'bg-card shadow-soft'
      }`}
    >
      {badge !== undefined && (
        <span className="absolute right-3 top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-coral-400 px-1.5 text-[11px] font-bold text-white">
          {badge}
        </span>
      )}
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl" style={{ background: `${tint}14`, color: tint }}>
        {icon}
      </span>
      <span className="mt-2 block font-jp font-bold text-ink">{title}</span>
      <span className="block font-jp text-[11px] text-ink-mute">{sub}</span>
    </button>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2.5 flex items-center gap-2 px-1 font-jp text-sm font-bold text-ink-soft">
      <span className="h-3.5 w-1 rounded-full bg-brand-500" />
      {children}
    </h2>
  )
}
