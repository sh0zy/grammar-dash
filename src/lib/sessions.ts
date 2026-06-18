import type { Session } from '../App'
import { selectQuestions, questionsByIds } from '../data'
import { useProgress } from '../store/progress'

/** テスト直前モード：復習リスト優先＋ランダムで10問 */
export function buildExam(): Session {
  const { reviewIds } = useProgress.getState()
  const review = questionsByIds(reviewIds).slice(0, 10)
  const need = 10 - review.length
  let fill = selectQuestions({ field: 'mixed', type: 'mixed', count: 'all' })
    .filter((q) => !review.some((r) => r.id === q.id))
    .slice(0, need)
  return {
    questions: [...review, ...fill],
    title: 'テスト直前モード',
    isReview: review.length > 0,
  }
}

/** 今日のおすすめ：間違いがあれば復習、なければ全分野ミックス5問 */
export function buildRecommend(): Session {
  const { reviewIds } = useProgress.getState()
  if (reviewIds.length > 0) {
    return {
      questions: questionsByIds(reviewIds).slice(0, 10),
      title: 'まちがい復習',
      isReview: true,
    }
  }
  return {
    questions: selectQuestions({ field: 'mixed', type: 'mixed', count: 5 }),
    title: '今日のおすすめ',
  }
}
