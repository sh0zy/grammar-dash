import type { Question } from '../types'

/** 入力比較用の正規化：小文字化・記号除去・空白圧縮 */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[.,!?;:"“”]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Fisher–Yates シャッフル（非破壊） */
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** 入力系（fill/compose/spell）の正誤判定 */
export function checkText(q: Question, input: string): boolean {
  const n = normalize(input)
  if (!n) return false
  const candidates = [q.answer, ...(q.accept ?? [])].map(normalize)
  return candidates.includes(n)
}

/** スペル書きの文字差分（合っている文字数とミス位置） */
export function diffChars(answer: string, input: string) {
  const a = answer.toLowerCase()
  const b = input.toLowerCase()
  const len = Math.max(a.length, b.length)
  const marks: { ch: string; ok: boolean }[] = []
  for (let i = 0; i < len; i++) {
    const ic = b[i] ?? ''
    marks.push({ ch: ic || '·', ok: ic === a[i] && ic !== '' })
  }
  return marks
}

/** 並び替えの判定：選んだトークン順が正解順と一致するか */
export function checkOrder(tokens: string[], picked: string[]): boolean {
  if (picked.length !== tokens.length) return false
  return tokens.every((t, i) => normalize(t) === normalize(picked[i]))
}

/** 選択肢ラベル A B C D */
export const LETTERS = ['A', 'B', 'C', 'D']
