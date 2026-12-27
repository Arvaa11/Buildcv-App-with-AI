import { useState } from "react"
import { Link } from "react-router-dom"
import AtsMatch from "../components/ai/AtsMatch"
import CoverLetter from "../components/ai/CoverLetter"
import ResumeReview from "../components/ai/ResumeReview"
import { hasResumeContent, readSavedResume } from "../utils/resumeText"

const TOOLS = [
  { id: "ats", label: "ATS match", Component: AtsMatch },
  { id: "cover", label: "Cover letter", Component: CoverLetter },
  { id: "review", label: "Resume review", Component: ResumeReview },
]

function AITools() {
  const [activeTool, setActiveTool] = useState("ats")
  const [resume] = useState(readSavedResume)

  const ready = hasResumeContent(resume)
  const Active = TOOLS.find((tool) => tool.id === activeTool).Component

  return (
    <main className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0B1020] sm:text-4xl">
          AI resume tools
        </h1>
        <p className="mt-3 text-[15px] leading-7 text-[#475467]">
          Tailor your resume to a job, write a cover letter, or get a
          recruiter-style review. These tools read the resume you saved in the
          builder.
        </p>
        <p className="mt-2 text-[12px] leading-5 text-[#718096]">
          Your name, summary, experience, education, skills, and projects are
          sent to Google Gemini to generate results. Email, phone, and links
          are not sent.
        </p>
      </header>

      {!ready ? (
        <section className="mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center">
          <h2 className="text-lg font-bold text-[#111827]">
            Add some resume content first
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#475467]">
            The tools need your job title, experience, or skills to work from.
            Fill in a few sections in the builder, then come back.
          </p>
          <Link
            to="/builder"
            className="
              mt-5 inline-flex rounded-xl bg-[#4F46E5] px-5 py-3 text-sm
              font-bold text-white hover:bg-[#4338CA]
              focus-visible:outline-none focus-visible:ring-4
              focus-visible:ring-[#C7D2FE]
            "
          >
            Open the builder
          </Link>
        </section>
      ) : (
        <>
          <div
            role="tablist"
            aria-label="AI tools"
            className="mt-8 inline-flex flex-wrap gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1"
          >
            {TOOLS.map((tool) => (
              <button
                key={tool.id}
                id={`tab-${tool.id}`}
                role="tab"
                type="button"
                aria-selected={activeTool === tool.id}
                aria-controls="ai-tool-panel"
                onClick={() => setActiveTool(tool.id)}
                className={`
                  rounded-lg px-4 py-2 text-[13px] font-bold transition-colors
                  focus-visible:outline-none focus-visible:ring-4
                  focus-visible:ring-[#C7D2FE]
                  ${activeTool === tool.id
                    ? "bg-[#4F46E5] text-white"
                    : "text-[#475467] hover:bg-[#F1F5F9]"}
                `}
              >
                {tool.label}
              </button>
            ))}
          </div>

          <div
            id="ai-tool-panel"
            role="tabpanel"
            aria-labelledby={`tab-${activeTool}`}
            className="mt-6"
          >
            <Active key={activeTool} resume={resume} />
          </div>

          <p className="mt-8 text-[12px] text-[#718096]">
            Working from {resume?.personal?.fullName || "your saved resume"}.{" "}
            <Link
              to="/builder"
              className="font-semibold text-[#4F46E5] hover:underline"
            >
              Edit in the builder
            </Link>
          </p>
        </>
      )}
    </main>
  )
}

export default AITools
