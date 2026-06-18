import type { FieldId, QType, Question } from '../types'
import { shuffle } from '../lib/util'
import { perfect } from './perfect'
import { modal } from './modal'
import { passive } from './passive'
import { active } from './active'
import { voice } from './voice'
import { general } from './general'

export const ALL: Question[] = [
  ...perfect,
  ...modal,
  ...passive,
  ...active,
  ...voice,
  ...general,
]

export const BY_ID: Record<string, Question> = Object.fromEntries(
  ALL.map((q) => [q.id, q]),
)

/** 分野×形式ごとの問題数 */
export function countBy(field: FieldId, type: QType): number {
  return ALL.filter((q) => q.field === field && q.type === type).length
}

export function countByField(field: FieldId): number {
  return ALL.filter((q) => q.field === field).length
}

export interface SelectOpts {
  field: FieldId | 'mixed'
  type: QType | 'mixed'
  count: number | 'all'
}

export function selectQuestions(opts: SelectOpts): Question[] {
  let pool = ALL
  if (opts.field !== 'mixed') pool = pool.filter((q) => q.field === opts.field)
  if (opts.type !== 'mixed') pool = pool.filter((q) => q.type === opts.type)
  const shuffled = shuffle(pool)
  if (opts.count === 'all') return shuffled
  return shuffled.slice(0, Math.min(opts.count, shuffled.length))
}

export function questionsByIds(ids: string[]): Question[] {
  return ids.map((id) => BY_ID[id]).filter(Boolean)
}
