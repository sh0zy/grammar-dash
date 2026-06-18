import { useEffect, useState } from 'react'
import type { FieldId, QType, Question } from './types'
import { Shell } from './components/Shell'
import BottomTab, { type TabKey } from './components/BottomTab'
import Home from './screens/Home'
import FieldSelect from './screens/FieldSelect'
import FormatSelect from './screens/FormatSelect'
import CountSelect from './screens/CountSelect'
import Quiz from './screens/Quiz'
import Review from './screens/Review'
import Stats from './screens/Stats'
import { selectQuestions } from './data'
import { playSound, setupSoundUnlock } from './lib/sound'

export interface Session {
  questions: Question[]
  title: string
  isReview?: boolean
}

type Route = 'home' | 'field' | 'format' | 'count' | 'quiz' | 'review' | 'stats'

export default function App() {
  const [route, setRoute] = useState<Route>('home')
  const [field, setField] = useState<FieldId | 'mixed'>('mixed')
  const [type, setType] = useState<QType | 'mixed'>('mixed')
  const [session, setSession] = useState<Session | null>(null)

  useEffect(() => setupSoundUnlock(), [])

  const go = (r: Route) => {
    if (r !== route) void playSound('tap')
    setRoute(r)
  }

  const navigate = (tab: TabKey) => {
    if (tab === 'home') return go('home')
    if (tab === 'review') return go('review')
    if (tab === 'stats') return go('stats')
    // learn：分野選択へ（条件をリセット）
    setField('mixed')
    setType('mixed')
    go('field')
  }

  const startSession = (s: Session) => {
    void playSound('tap')
    setSession(s)
    setRoute('quiz')
  }

  const startQuiz = (count: number | 'all') => {
    const questions = selectQuestions({ field, type, count })
    const fLabel = field === 'mixed' ? 'ランダム' : undefined
    startSession({
      questions,
      title: fLabel ?? '演習',
    })
  }

  return (
    <Shell>
      {route === 'home' && (
        <Home
          onChooseField={(f) => {
            setField(f)
            setType('mixed')
            go('format')
          }}
          onStartSession={startSession}
          onReview={() => go('review')}
          onStats={() => go('stats')}
        />
      )}

      {route === 'field' && (
        <FieldSelect
          onBack={() => go('home')}
          onPick={(f) => {
            setField(f)
            go('format')
          }}
        />
      )}

      {route === 'format' && (
        <FormatSelect
          field={field}
          onBack={() => go('field')}
          onPick={(t) => {
            setType(t)
            go('count')
          }}
        />
      )}

      {route === 'count' && (
        <CountSelect
          field={field}
          type={type}
          onBack={() => go('format')}
          onPick={(c) => startQuiz(c)}
        />
      )}

      {route === 'quiz' && session && (
        <Quiz
          session={session}
          onHome={() => go('home')}
          onRetry={() =>
            startSession({ ...session, questions: [...session.questions] })
          }
        />
      )}

      {route === 'review' && (
        <Review onBack={() => go('home')} onStartSession={startSession} />
      )}

      {route === 'stats' && <Stats onBack={() => go('home')} />}

      {route !== 'quiz' && (
        <BottomTab active={activeTab(route)} onNavigate={navigate} />
      )}
    </Shell>
  )
}

function activeTab(route: Route): TabKey {
  if (route === 'field' || route === 'format' || route === 'count') return 'learn'
  if (route === 'review') return 'review'
  if (route === 'stats') return 'stats'
  return 'home'
}
