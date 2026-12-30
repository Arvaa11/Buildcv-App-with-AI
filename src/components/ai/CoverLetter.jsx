import { useState } from "react"
import { streamAi } from "../../utils/aiClient"
import { resumeToText } from "../../utils/resumeText"
import SaveResult from "./SaveResult"
import {
  ErrorNote, Field, Panel, RunButton, inputClass,
} from "./shared"

const TONES = [
  { id: "professional", label: "Professional" },
  { id: "friendly", label: "Friendly" },
  { id: "confident", label: "Confident" },
]

function CoverLetter({ resume }) {
  const [company, setCompany] = useState("")
  const [role, setRole] = useState("")
  const [tone, setTone] = useState("professional")
  const [jobDescription, setJobDescription] = useState("")
  const [letter, setLetter] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const run = async () => {
    setLoading(true)
    setError("")
    setLetter("")
    setCopied(false)

    try {
      // The letter appears word by word while it is being written
      const text = await streamAi(
        "cover-letter",
        {
          resume: resumeToText(resume),
          fullName: resume?.personal?.fullName || "",
          jobDescription,
          company,
          role,
          tone,
        },
        (partial) => setLetter(partial)
      )
      setLetter(text.trim())
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(letter)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError("Copy failed. Select the text and copy it manually.")
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <Panel title="Application details">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="cl-company" label="Company">
              <input
                id="cl-company"
                value={company}
                maxLength={120}
                onChange={(event) => setCompany(event.target.value)}
                placeholder="Optional"
                className={inputClass}
              />
            </Field>

            <Field id="cl-role" label="Role">
              <input
                id="cl-role"
                value={role}
                maxLength={120}
                onChange={(event) => setRole(event.target.value)}
                placeholder="Optional"
                className={inputClass}
              />
            </Field>
          </div>

          <fieldset>
            <legend className="mb-2 text-[12px] font-bold text-[#334155]">
              Tone
            </legend>
            <div className="flex flex-wrap gap-2">
              {TONES.map((option) => (
                <label
                  key={option.id}
                  className={`
                    cursor-pointer rounded-lg border px-3.5 py-2 text-[12px]
                    font-bold transition-colors
                    has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-[#C7D2FE]
                    ${tone === option.id
                      ? "border-[#4F46E5] bg-[#EEF2FF] text-[#4338CA]"
                      : "border-[#E2E8F0] bg-white text-[#475467] hover:border-[#CBD5E1]"}
                  `}
                >
                  <input
                    type="radio"
                    name="cover-tone"
                    value={option.id}
                    checked={tone === option.id}
                    onChange={() => setTone(option.id)}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>

          <Field id="cl-jd" label="Job description">
            <textarea
              id="cl-jd"
              rows={10}
              maxLength={8000}
              value={jobDescription}
              onChange={(event) => setJobDescription(event.target.value)}
              placeholder="Paste the job posting here..."
              className={inputClass}
            />
          </Field>

          <RunButton
            onClick={run}
            loading={loading}
            busy="Writing..."
            disabled={jobDescription.trim().length < 50}
          >
            Write cover letter
          </RunButton>
        </div>
      </Panel>

      <div className="space-y-4" aria-live="polite">
        <ErrorNote message={error} />

        {!letter && !error && (
          <Panel>
            <p className="text-sm leading-6 text-[#475467]">
              Your letter will appear here, built from your resume and the job
              description. Edit it before you send it.
            </p>
          </Panel>
        )}

        {letter && (
          <Panel title="Your cover letter">
            <textarea
              aria-label="Cover letter text"
              value={letter}
              onChange={(event) => setLetter(event.target.value)}
              readOnly={loading}
              rows={18}
              className={inputClass}
            />
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copy}
                disabled={loading}
                className="
                  rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-3.5 py-2
                  text-[12px] font-bold text-[#4338CA] hover:bg-[#E0E7FF]
                  focus-visible:outline-none focus-visible:ring-4
                  focus-visible:ring-[#C7D2FE]
                "
              >
                {copied ? "Copied" : "Copy letter"}
              </button>
              <span className="text-[11px] text-[#718096]">
                {loading
                  ? "Writing your letter..."
                  : "Check every detail before sending."}
              </span>
            </div>

            <div className="mt-3">
              <SaveResult
                kind="cover_letter"
                title={`Cover letter - ${role || company || "general"}`.slice(0, 160)}
                content={{ letter, company, role, tone }}
                disabled={loading}
              />
            </div>
          </Panel>
        )}
      </div>
    </div>
  )
}

export default CoverLetter
