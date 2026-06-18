import type { FieldId, QType } from '../types'

interface IconProps {
  className?: string
  strokeWidth?: number
}

function Svg({ className, strokeWidth = 1.7, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  )
}

/* ---------- 分野アイコン（モノライン） ---------- */
export function FieldIcon({ id, className }: { id: FieldId; className?: string }) {
  switch (id) {
    case 'perfect': // 完了形＝時間の経過（時計）
      return (
        <Svg className={className}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7.5V12l3 2" />
        </Svg>
      )
    case 'modal': // 助動詞＝可能性（鍵）
      return (
        <Svg className={className}>
          <circle cx="8" cy="12" r="3.2" />
          <path d="M11.2 12H20M17 12v3M20 12v2.5" />
        </Svg>
      )
    case 'passive': // 受動態＝受ける（中へ入る矢印）
      return (
        <Svg className={className}>
          <path d="M5 14.5v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3" />
          <path d="M12 4v9m-3.2-3.2L12 13l3.2-3.2" />
        </Svg>
      )
    case 'active': // 能動態＝動作する（前進する矢印）
      return (
        <Svg className={className}>
          <path d="M4 6v12" />
          <path d="M7.5 12H20m-4.5-4.5L20 12l-4.5 4.5" />
        </Svg>
      )
    case 'voice': // 態＝能動⇄受動（双方向）
      return (
        <Svg className={className}>
          <path d="M5 9h12l-3-3M5 9l3 3" />
          <path d="M19 15H7l3 3M19 15l-3 3" />
        </Svg>
      )
    case 'general': // 文法総合＝積層
      return (
        <Svg className={className}>
          <path d="M12 4l8 4-8 4-8-4 8-4z" />
          <path d="M4 12l8 4 8-4M4 16l8 4 8-4" />
        </Svg>
      )
  }
}

/* ---------- 形式アイコン（モノライン） ---------- */
export function FormatIcon({ type, className }: { type: QType; className?: string }) {
  switch (type) {
    case 'mc4':
      return (
        <Svg className={className}>
          <circle cx="6" cy="8" r="1.4" />
          <circle cx="6" cy="16" r="1.4" />
          <path d="M10 8h9M10 16h9" />
        </Svg>
      )
    case 'fill':
      return (
        <Svg className={className}>
          <path d="M4 19l3-.7 9.5-9.5-2.3-2.3L4.7 16 4 19z" />
          <path d="M14 7l3 3" />
        </Svg>
      )
    case 'order':
      return (
        <Svg className={className}>
          <path d="M4 8h12l-3-3M4 8l3 3" />
          <path d="M20 16H8l3 3M20 16l-3 3" />
        </Svg>
      )
    case 'compose':
      return (
        <Svg className={className}>
          <path d="M7 4h7l4 4v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" />
          <path d="M14 4v4h4M9 13h6M9 16.5h4" />
        </Svg>
      )
    case 'truefalse':
      return (
        <Svg className={className}>
          <circle cx="8" cy="12" r="3.3" />
          <path d="M15 9.5l4.5 5M19.5 9.5l-4.5 5" />
        </Svg>
      )
    case 'convo':
      return (
        <Svg className={className}>
          <path d="M5 6h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-8l-4 3v-3H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z" />
        </Svg>
      )
    case 'choice':
      return (
        <Svg className={className}>
          <rect x="5" y="5" width="14" height="14" rx="3" />
          <path d="M9 12l2.3 2.3L16 9.5" />
        </Svg>
      )
    case 'spell':
      return (
        <Svg className={className}>
          <rect x="4" y="7.5" width="16" height="9" rx="2" />
          <path d="M8 11h.01M12 11h.01M16 11h.01M9 14h6" />
        </Svg>
      )
  }
}

/* ---------- アクションアイコン ---------- */
export function Flame({ className, strokeWidth }: IconProps) {
  return (
    <Svg className={className} strokeWidth={strokeWidth}>
      <path d="M12 3c.5 2.5-1.5 3.5-1.5 5.5a2 2 0 0 0 3.3 1.5C15 8.5 14.5 6.5 14.5 6.5c2 1.5 3.5 4 3.5 7a6 6 0 1 1-12 0c0-2 1-3.5 2.5-4.5 0 1.5 1 2.5 1.5 2.5C9 9 10.5 5.5 12 3z" />
    </Svg>
  )
}
export function Bolt({ className, strokeWidth }: IconProps) {
  return (
    <Svg className={className} strokeWidth={strokeWidth}>
      <path d="M13 3L5 13h6l-1 8 8-10h-6l1-8z" />
    </Svg>
  )
}
export function Bookmark({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M7 4h10v16l-5-3.2L7 20V4z" />
    </Svg>
  )
}
export function Refresh({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 12a7 7 0 1 1 2 4.9M5 12V8m0 4h4" />
    </Svg>
  )
}
export function Dice({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="M9 9h.01M15 15h.01M12 12h.01" />
    </Svg>
  )
}
export function Chart({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 19V5m0 14h14M9 19v-6m4 6V9m4 10v-9" />
    </Svg>
  )
}
export function Target({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.5" />
    </Svg>
  )
}
export function Bulb({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M9.5 18h5M10.5 21h3M12 3a6 6 0 0 1 4 10.5c-.8.8-1 1.5-1 2.5H9c0-1-.2-1.7-1-2.5A6 6 0 0 1 12 3z" />
    </Svg>
  )
}
