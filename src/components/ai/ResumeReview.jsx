import { useState } from "react"
import { callAi } from "../../utils/aiClient"
import { resumeToText } from "../../utils/resumeText"
import SaveResult from "./SaveResult"
import {
  ErrorNote, Field, Panel, RunButton, ScoreBar, inputClass,
} from "./shared"

const PRIORITY_STYLES = {
  high: "bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]",
  medium: "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]",
  low: "bg-[#F1F5F9] text-[#475467] border-[#E2E8F0]",
}

function ResumeReview({ resume }) {
  const [targetRole, setTargetRole] = useState("")
  const [result, setResult] = useState(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const run = async () => {
    setLoading(true)
    setError("")
    setResult(null)

    try {
      setResult(
        await callAi("review-resume", {
          resume: resumeToText(resume),
          targetRole,
        })
      )
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <Panel title="Review settings">
        <div className="space-y-4">
          <Field
            id="rv-role"
            label="Target role"
            hint="Optional. Adds role-specific feedback."
          >
            <input
              id="rv-role"
              value={targetRole}
              maxLength={120}
              onChange={(event) => setTargetRole(event.target.value)}
              placeholder="e.g. Frontend developer"
              className={inputClass}
            />
          </Field>

          <RunButton onClick={run} loading={loading} busy="Reviewing...">
            Review my resume
          </RunButton>
        </div>
      </Panel>

      <div className="space-y-4" aria-live="polite">
        <ErrorNote message={error} />

        {!result && !error && (
          <Panel>
            <p className="text-sm leading-6 text-[#475467]">
              Get a recruiter-style review of your saved resume, with the most
              important fixes first.
            </p>
          </Panel>
        )}

        {result && (
          <>
            <Panel>
              <ScoreBar score={result.score} label="Overall quality" />
              <p className="mt-4 text-sm leading-6 text-[#475467]">
                {result.summary}
              </p>
            </Panel>

            {result.strengths.length > 0 && (
              <Panel title="What works">
                <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#1F2937]">
                  {result.strengths.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Panel>
            )}

            <Panel title="What to fix">
              <ol className="space-y-4">
                {result.improvements.map((item, index) => (
                  <li
                    key={index}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[13px] font-bold text-[#111827]">
                        {item.section}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${PRIORITY_STYLES[item.priority]}`}
                      >
                        {item.priority} priority
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[#475467]">
                      {item.issue}
                    </p>
                    <p className="mt-2 whitespace-pre-line text-sm leading-6 text-[#1F2937]">
                      {item.fix}
                    </p>
                  </li>
                ))}
              </ol>
            </Panel>

            <SaveResult
              kind="resume_review"
              title={`Resume review - ${result.score}/100`}
              content={result}
            />
          </>
        )}
      </div>
    </div>
  )
}

export default ResumeReview
