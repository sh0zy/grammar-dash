interface Props {
  prompt: string
}

/** 問題文を表示。空欄 (    ) を蛍光マーカーの隙間に、会話の A:/B: を整形 */
export default function PromptView({ prompt }: Props) {
  const lines = prompt.split('\n')
  return (
    <div className="space-y-2">
      {lines.map((line, i) => {
        const speaker = /^([AB]):\s?/.exec(line)
        const text = speaker ? line.slice(speaker[0].length) : line
        return (
          <p key={i} className="flex items-start font-display text-[1.45rem] font-medium leading-snug text-ink">
            {speaker && (
              <span
                className={`mr-2.5 mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  speaker[1] === 'A' ? 'bg-ink text-paper' : 'bg-brand-500 text-white'
                }`}
              >
                {speaker[1]}
              </span>
            )}
            <span>{renderBlanks(text)}</span>
          </p>
        )
      })}
    </div>
  )
}

function renderBlanks(text: string) {
  const parts = text.split(/\(\s*\)|\(\s+\)|\(    \)/)
  if (parts.length === 1) return text
  const out: React.ReactNode[] = []
  parts.forEach((p, i) => {
    out.push(<span key={`t${i}`}>{p}</span>)
    if (i < parts.length - 1) {
      out.push(
        <span
          key={`b${i}`}
          className="mx-1 inline-block min-w-[3.6rem] rounded-[5px] border-b-[3px] border-honey-400 bg-honey-100 align-middle"
        >
          &nbsp;
        </span>,
      )
    }
  })
  return out
}
