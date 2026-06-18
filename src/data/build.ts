import type { Difficulty, FieldId, Question } from '../types'

/** 分野ごとの問題ビルダー（id自動採番・冗長さ削減） */
export function makeBuilders(field: FieldId) {
  const counter: { [t: string]: number } = {}
  const nid = (t: string) => {
    counter[t] = (counter[t] ?? 0) + 1
    return `${field}-${t}-${counter[t]}`
  }

  return {
    /** 4択問題 */
    mc: (
      d: Difficulty,
      prompt: string,
      jp: string,
      choices: string[],
      answer: string,
      explanation: string,
      point: string,
    ): Question => ({
      id: nid('mc4'),
      field,
      type: 'mc4',
      difficulty: d,
      prompt,
      jp,
      choices,
      answer,
      explanation,
      point,
    }),

    /** 穴埋め（入力） */
    fill: (
      d: Difficulty,
      prompt: string,
      jp: string,
      answer: string,
      accept: string[],
      explanation: string,
      point: string,
    ): Question => ({
      id: nid('fill'),
      field,
      type: 'fill',
      difficulty: d,
      prompt,
      jp,
      answer,
      accept,
      explanation,
      point,
    }),

    /** 並び替え（tokensは正しい順で渡す） */
    order: (
      d: Difficulty,
      jp: string,
      tokens: string[],
      explanation: string,
      point: string,
    ): Question => ({
      id: nid('order'),
      field,
      type: 'order',
      difficulty: d,
      prompt: jp,
      jp: '日本語の意味に合うように単語を並べよう',
      tokens,
      answer: tokens.join(' '),
      explanation,
      point,
    }),

    /** 英作文 */
    compose: (
      d: Difficulty,
      jp: string,
      answer: string,
      accept: string[],
      explanation: string,
      point: string,
    ): Question => ({
      id: nid('compose'),
      field,
      type: 'compose',
      difficulty: d,
      prompt: jp,
      jp: '日本語を英語にしよう',
      answer,
      accept,
      explanation,
      point,
    }),

    /** 正誤問題 */
    tf: (
      d: Difficulty,
      prompt: string,
      isCorrect: boolean,
      correction: string,
      explanation: string,
      point: string,
    ): Question => ({
      id: nid('truefalse'),
      field,
      type: 'truefalse',
      difficulty: d,
      prompt,
      jp: 'この英文は正しい？間違い？',
      choices: ['正しい', '間違い'],
      answer: isCorrect ? '正しい' : '間違い',
      correction: isCorrect ? undefined : correction,
      explanation,
      point,
    }),

    /** 英会話穴埋め */
    convo: (
      d: Difficulty,
      prompt: string,
      choices: string[],
      answer: string,
      explanation: string,
      point: string,
    ): Question => ({
      id: nid('convo'),
      field,
      type: 'convo',
      difficulty: d,
      prompt,
      jp: '会話に合う表現をえらぼう',
      choices,
      answer,
      explanation,
      point,
    }),

    /** 選択問題 */
    choice: (
      d: Difficulty,
      prompt: string,
      choices: string[],
      answer: string,
      explanation: string,
      point: string,
    ): Question => ({
      id: nid('choice'),
      field,
      type: 'choice',
      difficulty: d,
      prompt,
      choices,
      answer,
      explanation,
      point,
    }),

    /** スペル書き（ヒント自動生成：頭文字＋文字数） */
    spell: (
      d: Difficulty,
      meaning: string,
      answer: string,
      accept: string[],
      explanation: string,
      point: string,
    ): Question => ({
      id: nid('spell'),
      field,
      type: 'spell',
      difficulty: d,
      prompt: `ヒント：${answer[0]}${'＿'.repeat(Math.max(answer.length - 1, 0))}（${answer.length}文字）`,
      jp: meaning,
      answer,
      accept,
      explanation,
      point,
    }),
  }
}
