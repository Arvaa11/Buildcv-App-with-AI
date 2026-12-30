import { Chips, ScoreBar } from "../ai/shared"

// Shows a saved AI result according to its kind
function ResultView({ kind, content }) {
  if (kind === "cover_letter") {
    return (
      <p className="whitespace-pre-line text-sm leading-6 text-[#1F2937]">
        {content?.letter}
      </p>
    )
  }

  if (kind === "ats_match") {
    return (
      <div className="space-y-4">
        <ScoreBar score={content?.score ?? 0} label="Match score" />
        <p className="text-sm leading-6 text-[#475467]">{content?.summary}</p>
        <div>
          <p className="mb-2 text-[12px] font-bold text-[#334155]">Matched</p>
          <Chips items={content?.matchedKeywords || []} tone="good" />
        </div>
        <div>
          <p className="mb-2 text-[12px] font-bold text-[#334155]">Missing</p>
          <Chips items={content?.missingKeywords || []} tone="warn" />
        </div>
      </div>
    )
  }

  if (kind === "resume_review") {
    return (
      <div className="space-y-4">
        <ScoreBar score={content?.score ?? 0} label="Overall quality" />
        <p className="text-sm leading-6 text-[#475467]">{content?.summary}</p>
        <ol className="space-y-3">
          {(content?.improvements || []).map((item, index) => (
            <li key={index} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              <p className="text-[13px] font-bold text-[#111827]">
                {item.section} ({item.priority})
              </p>
              <p className="mt-1 text-sm leading-6 text-[#475467]">{item.issue}</p>
              <p className="mt-1 whitespace-pre-line text-sm leading-6 text-[#1F2937]">
                {item.fix}
              </p>
            </li>
          ))}
        </ol>
      </div>
    )
  }

  return null
}

export default ResultView
