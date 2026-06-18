import { ALL } from '../src/data'

let errors = 0
const seen = new Set<string>()

for (const q of ALL) {
  const where = `${q.id}`
  if (seen.has(q.id)) {
    console.log(`DUP ID: ${where}`)
    errors++
  }
  seen.add(q.id)

  // 選択肢系：answer は choices に含まれる必要がある
  if (q.type === 'mc4' || q.type === 'choice' || q.type === 'convo' || q.type === 'truefalse') {
    if (!q.choices || q.choices.length < 2) {
      console.log(`NO CHOICES: ${where}`)
      errors++
    } else if (!q.choices.includes(q.answer)) {
      console.log(`ANSWER NOT IN CHOICES: ${where} answer="${q.answer}" choices=${JSON.stringify(q.choices)}`)
      errors++
    }
    // 選択肢の重複
    if (q.choices && new Set(q.choices).size !== q.choices.length) {
      console.log(`DUP CHOICE: ${where} ${JSON.stringify(q.choices)}`)
      errors++
    }
  }

  // 並び替え：tokens 必須、answer は tokens.join(' ')
  if (q.type === 'order') {
    if (!q.tokens || q.tokens.length < 2) {
      console.log(`BAD TOKENS: ${where}`)
      errors++
    } else if (q.answer !== q.tokens.join(' ')) {
      console.log(`ORDER ANSWER MISMATCH: ${where}`)
      errors++
    }
  }

  // 入力系：answer 必須
  if (q.type === 'fill' || q.type === 'spell' || q.type === 'compose') {
    if (!q.answer || !q.answer.trim()) {
      console.log(`EMPTY ANSWER: ${where}`)
      errors++
    }
  }

  // 正誤：間違いには correction が必要
  if (q.type === 'truefalse' && q.answer === '間違い' && !q.correction) {
    console.log(`NO CORRECTION: ${where}`)
    errors++
  }

  // 共通：解説・ポイント必須
  if (!q.explanation || !q.point) {
    console.log(`MISSING EXPLANATION/POINT: ${where}`)
    errors++
  }
}

console.log(`\nTOTAL QUESTIONS: ${ALL.length}`)
console.log(errors === 0 ? 'ALL CHECKS PASSED ✓' : `FOUND ${errors} ISSUES`)
