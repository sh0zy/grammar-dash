import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { FieldId, QType, Question } from '../types'

export interface Record {
  attempts: number
  correct: number
}

export interface HistoryItem {
  date: number
  field: FieldId | 'mixed'
  type: QType | 'mixed'
  total: number
  correct: number
}

interface ProgressState {
  /** key = `${field}:${type}` */
  records: Record_Map
  reviewIds: string[]
  bestStreak: number
  totalAnswered: number
  totalCorrect: number
  history: HistoryItem[]
  lastPlayed: number

  record: (q: Question, correct: boolean) => void
  finishSession: (h: HistoryItem) => void
  removeFromReview: (id: string) => void
  resetAll: () => void
}

type Record_Map = { [key: string]: Record }

export const recKey = (field: FieldId, type: QType) => `${field}:${type}`

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      records: {},
      reviewIds: [],
      bestStreak: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      history: [],
      lastPlayed: 0,

      record: (q, correct) =>
        set((s) => {
          const key = recKey(q.field, q.type)
          const prev = s.records[key] ?? { attempts: 0, correct: 0 }
          const records = {
            ...s.records,
            [key]: {
              attempts: prev.attempts + 1,
              correct: prev.correct + (correct ? 1 : 0),
            },
          }
          let reviewIds = s.reviewIds
          if (correct) {
            reviewIds = s.reviewIds.filter((id) => id !== q.id)
          } else if (!s.reviewIds.includes(q.id)) {
            reviewIds = [q.id, ...s.reviewIds]
          }
          return {
            records,
            reviewIds,
            totalAnswered: s.totalAnswered + 1,
            totalCorrect: s.totalCorrect + (correct ? 1 : 0),
            lastPlayed: Date.now(),
          }
        }),

      finishSession: (h) =>
        set((s) => ({ history: [h, ...s.history].slice(0, 50) })),

      removeFromReview: (id) =>
        set((s) => ({ reviewIds: s.reviewIds.filter((x) => x !== id) })),

      resetAll: () =>
        set({
          records: {},
          reviewIds: [],
          bestStreak: 0,
          totalAnswered: 0,
          totalCorrect: 0,
          history: [],
          lastPlayed: 0,
        }),
    }),
    { name: 'grammar-dash-progress-v1' },
  ),
)

/** 連続正解（ベスト）を更新するユーティリティ */
export function updateBestStreak(streak: number) {
  useProgress.setState((s) => ({ bestStreak: Math.max(s.bestStreak, streak) }))
}
