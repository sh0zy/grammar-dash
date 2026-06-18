export type FieldId = 'perfect' | 'modal' | 'passive' | 'active' | 'voice' | 'general'

export type QType =
  | 'mc4' // 4択問題
  | 'fill' // 穴埋め（入力）
  | 'order' // 並び替え
  | 'compose' // 英作文
  | 'truefalse' // 正誤
  | 'convo' // 英会話穴埋め
  | 'choice' // 選択（2〜4択）
  | 'spell' // スペル書き

export type Difficulty = 'easy' | 'normal' | 'hard'

export interface Question {
  id: string
  field: FieldId
  type: QType
  difficulty: Difficulty
  /** 問題の主文。空欄は (    ) で表現。会話文は \n 区切り。 */
  prompt: string
  /** 日本語訳・意味・ヒント */
  jp?: string
  /** 選択肢（mc4 / choice / convo / truefalse 用） */
  choices?: string[]
  /** 正解（選択肢なら文字列、並び替えは正しい文） */
  answer: string
  /** 入力系で許容する別解（小文字比較） */
  accept?: string[]
  /** 並び替え用の単語トークン（正しい順で格納） */
  tokens?: string[]
  /** 短い解説 */
  explanation: string
  /** 覚えるポイント（テストで使える一言） */
  point: string
  /** 正誤問題で「間違い」のときの修正文 */
  correction?: string
}

export interface FieldMeta {
  id: FieldId
  name: string
  desc: string
  /** モノラインアイコン・チップに使う基調色（HEX） */
  color: string
}

export const QTYPE_LABEL: Record<QType, string> = {
  mc4: '4択問題',
  fill: '穴埋め',
  order: '並び替え',
  compose: '英作文',
  truefalse: '正誤問題',
  convo: '英会話穴埋め',
  choice: '選択問題',
  spell: 'スペル書き',
}

export const QTYPE_EMOJI: Record<QType, string> = {
  mc4: '🅰️',
  fill: '✏️',
  order: '🔀',
  compose: '📝',
  truefalse: '⭕',
  convo: '💬',
  choice: '✅',
  spell: '🔤',
}

export const QTYPE_DESC: Record<QType, string> = {
  mc4: '4つの選択肢から正しい語句を選ぶ',
  fill: '空欄に入る語を入力する',
  order: '単語カードを並べて英文を作る',
  compose: '日本語を読んで英文を書く',
  truefalse: '英文が正しいか間違いか判定する',
  convo: '会話文の空欄に入る表現を選ぶ',
  choice: '文法・語法の違いを選ぶ',
  spell: '意味・ヒントから単語を入力する',
}

export const QTYPES: QType[] = [
  'mc4',
  'fill',
  'order',
  'compose',
  'truefalse',
  'convo',
  'choice',
  'spell',
]

export const DIFF_LABEL: Record<Difficulty, string> = {
  easy: 'やさしい',
  normal: '標準',
  hard: '難しい',
}

export const FIELDS: FieldMeta[] = [
  {
    id: 'perfect',
    name: '完了形',
    desc: '現在・過去・未来完了／経験・継続・完了・結果',
    color: '#2E7D6B',
  },
  {
    id: 'modal',
    name: '助動詞',
    desc: 'can / must / should / would ＋ have＋過去分詞',
    color: '#3D6AA6',
  },
  {
    id: 'passive',
    name: '受動態',
    desc: 'be＋過去分詞／助動詞・完了形・文型別の受け身',
    color: '#B07A2B',
  },
  {
    id: 'active',
    name: '能動態',
    desc: '主語が動作をする形／受動態⇄能動態の書きかえ',
    color: '#C0553F',
  },
  {
    id: 'voice',
    name: '態（総合）',
    desc: '能動・受動の使い分け／態の総合演習',
    color: '#7A5EA6',
  },
  {
    id: 'general',
    name: '文法総合',
    desc: '時制・語順・文型・熟語・会話表現',
    color: '#4B5563',
  },
]

export const FIELD_MAP: Record<FieldId, FieldMeta> = Object.fromEntries(
  FIELDS.map((f) => [f.id, f]),
) as Record<FieldId, FieldMeta>
