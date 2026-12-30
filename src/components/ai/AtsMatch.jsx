import { useState } from "react"
import { callAi } from "../../utils/aiClient"
import { resumeToText } from "../../utils/resumeText"
import SaveResult from "./SaveResult"
import {
  Chips, ErrorNote, Field, Panel, RunButton, ScoreBar, inputClass,
} from "./shared"

function AtsMatch({ resume }) {
  const [jobDescription, setJobDescription] = useState("")
  const [result, setResult] = useState(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const run = async () => {
    setLoading(true)
    setError("")
    setResult(null)

    try {
      setResult(
        await callAi("ats-match", {
          resume: resumeToText(resume),
          jobDescription,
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
      <Panel title="Job description">
        <div className="space-y-4">
          <Field
            id="ats-jd"
            label="Paste the job posting"
            hint="Include the requirements and responsibilities sections."
          >
            <textarea
              id="ats-jd"
              rows={14}
              maxLength={8000}
              value={jobDescription}
              onChange={(event) => setJobDescription(event.target.value)}
              placeholder="Paste the full job description here..."
              className={inputClass}
            />
          </Field>

          <RunButton
            onClick={run}
            loading={loading}
            busy="Analyzing..."
            disabled={jobDescription.trim().length < 50}
          >
            Check match
          </RunButton>
        </div>
      </Panel>

      <div className="space-y-4" aria-live="polite">
        <ErrorNote message={error} />

        {!result && !error && (
          <Panel>
            <p className="text-sm leading-6 text-[#475467]">
              Paste a job description to see how well your resume covers its
              requirements, which keywords are missing, and what to change.
            </p>
          </Panel>
        )}

        {result && (
          <>
            <Panel>
              <ScoreBar score={result.score} label="Match score" />
              <p className="mt-4 text-sm leading-6 text-[#475467]">
                {result.summary}
              </p>
              <p className="mt-3 text-[11px] leading-5 text-[#718096]">
                This is an AI estimate. Real applicant tracking systems score
                differently, so use it as a guide.
              </p>
            </Panel>

            <Panel title="Keywords your resume shows">
              <Chips items={result.matchedKeywords} tone="good" />
            </Panel>

            <Panel title="Keywords to consider adding">
              <Chips items={result.missingKeywords} tone="warn" />
            </Panel>

            {result.suggestions.length > 0 && (
              <Panel title="What to change">
                <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#1F2937]">
                  {result.suggestions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Panel>
            )}

            <SaveResult
              kind="ats_match"
              title={`ATS match - ${result.score}/100`}
              content={{ ...result, jobExcerpt: jobDescription.slice(0, 300) }}
            />
          </>
        )}
      </div>
    </div>
  )
}

export default AtsMatch
