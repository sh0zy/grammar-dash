# 文法ダッシュ（grammar-dash）— 進捗

高校3年生向け 英文法 定期テスト直前対策アプリ。スマホ縦画面・UI/UX最重視。

## 技術スタック
- React 18 + Vite 5 + TypeScript(strict) + Tailwind 3
- 状態管理：Zustand（persist で localStorage 保存）
- グラフ：自前の divバー（軽量・依存追加なし）
- アニメ：Tailwind keyframes（pop-in / slide-up / check-draw 等）

## 実装状況（v0.1 完成・ビルドgreen）
### 画面（src/screens/）
- Home：累計正答率/連続正解/問題数、テスト直前モード、今日のおすすめ、復習リスト、分野一覧、ランダム、成績
- FieldSelect：6分野＋全分野ミックス（各分野の問題数表示）
- FormatSelect：8形式＋全形式ミックス（分野×形式の正答率・問題数表示）
- CountSelect：5/10/20/ぜんぶ
- Quiz：1問ずつ・進捗バー・正答率・連続正解🔥・正解アニメ・解説（正解/自分の答え/解説/覚えるポイント/修正文）・結果画面
- Review：間違い自動蓄積、再挑戦、解決で削除
- Stats：分野別＋形式別の正答率バー、最も苦手な分野、リセット

### 解答UI（src/components/Answers.tsx）8形式すべて
mc4 / choice / convo（タップ選択）・truefalse（○✕）・fill,spell（入力＋スペル文字差分）・compose（textarea）・order（カードタップ並び替え）

### 問題データ（src/data/）★960問
6分野 × 8形式 × 各20問 = 960問。各問に answer/解説/覚えるポイント/難易度/分野/形式を設定。
- perfect（完了形）/ modal（助動詞）/ passive（受動態）/ active（能動態）/ voice（態・総合）/ general（文法総合）
- ビルダー `src/data/build.ts` で冗長さを削減しつつ1問ずつ手書き
- `scripts/validate.ts`：answerが選択肢に含まれるか・order整合・重複ID・解説欠落を検査 → 960問ALL PASS

## コマンド
```
npm install
npm run dev      # 開発
npm run build    # 型チェック＋本番ビルド
# データ検査： node_modules/.bin/esbuild scripts/validate.ts --bundle --format=esm --platform=node --outfile=tmp.mjs && node tmp.mjs
```

## 今後の候補（未実装）
- PWA化（manifest/Service Worker）・Capacitorでアプリ化
- 出題数「5/10/20」以外のカスタム、難易度フィルタ（データにdifficultyは保持済）
- 連続正解のベスト更新演出、効果音
- 問題追加（各形式21問目以降）
