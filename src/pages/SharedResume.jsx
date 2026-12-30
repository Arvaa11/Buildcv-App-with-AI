import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import ResumePreview from "../components/ResumePreview"
import { isCloudEnabled } from "../lib/supabase"
import { getSharedResume } from "../utils/cloudResumes"
import { downloadResumePdf } from "../utils/downloadResumePdf"

// =====================================================
// PUBLIC RESUME PAGE  (/r/<secret code>)
// Visitors need no account. The page works only while the
// owner has sharing turned on.
// =====================================================

const EMPTY = {
  personal: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    summary: "",
  },
  profileImage: "",
  education: [],
  experience: [],
  skills: [],
  projects: [],
}

function normalize(data) {
  const source = data && typeof data === "object" ? data : {}
  return {
    ...EMPTY,
    ...source,
    personal: { ...EMPTY.personal, ...(source.personal || {}) },
    education: Array.isArray(source.education) ? source.education : [],
    experience: Array.isArray(source.experience) ? source.experience : [],
    skills: Array.isArray(source.skills) ? source.skills : [],
    projects: Array.isArray(source.projects) ? source.projects : [],
  }
}

function SharedResume() {
  const { slug } = useParams()
  const [state, setState] = useState({ status: "loading" })
  const [downloading, setDownloading] = useState(false)
  const [downloadError, setDownloadError] = useState("")

  useEffect(() => {
    let active = true

    if (!isCloudEnabled()) {
      setState({ status: "off" })
      return undefined
    }

    getSharedResume(slug)
      .then((resume) => {
        if (!active) return
        setState(resume ? { status: "ready", resume } : { status: "missing" })
      })
      .catch(() => active && setState({ status: "error" }))

    return () => {
      active = false
    }
  }, [slug])

  // Ask search engines not to list personal resumes
  useEffect(() => {
    const meta = document.createElement("meta")
    meta.name = "robots"
    meta.content = "noindex, nofollow"
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  const formData = state.status === "ready" ? normalize(state.resume.data) : null

  useEffect(() => {
    if (!formData) return undefined
    const previous = document.title
    const name = formData.personal.fullName
    document.title = name ? `${name} - Resume` : "Resume"
    return () => {
      document.title = previous
    }
  }, [formData])

  const download = async () => {
    setDownloading(true)
    setDownloadError("")
    try {
      await downloadResumePdf(formData)
    } catch {
      setDownloadError("Could not create the PDF. Please try again.")
    } finally {
      setDownloading(false)
    }
  }

  if (state.status !== "ready") {
    const messages = {
      loading: ["Loading resume...", ""],
      missing: [
        "This resume is not available",
        "The link may be wrong, or the owner stopped sharing it.",
      ],
      error: ["Could not load this resume", "Check your connection and try again."],
      off: ["Sharing is not set up on this site", ""],
    }
    const [title, detail] = messages[state.status]

    return (
      <main className="mx-auto max-w-md px-4 pb-20 pt-32 text-center">
        <h1 className="text-xl font-extrabold text-[#0B1020]">{title}</h1>
        {detail && <p className="mt-2 text-sm leading-6 text-[#475467]">{detail}</p>}
        {state.status !== "loading" && (
          <Link to="/" className="mt-5 inline-flex rounded-xl bg-[#4F46E5] px-5 py-3 text-sm font-bold text-white hover:bg-[#4338CA]">
            Go to BuildCV
          </Link>
        )}
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#0F172A] px-4 pb-16 pt-24 sm:px-6">
      <div className="mx-auto flex max-w-[900px] flex-wrap items-center justify-between gap-3 pb-5">
        <p className="text-sm text-[#CBD5E1]">
          Made with{" "}
          <Link to="/" className="font-bold text-white hover:underline">
            BuildCV
          </Link>
        </p>
        <button
          type="button"
          onClick={download}
          disabled={downloading}
          className="rounded-xl bg-[#4F46E5] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#4338CA] disabled:opacity-60"
        >
          {downloading ? "Preparing PDF..." : "Download PDF"}
        </button>
      </div>

      {downloadError && (
        <p role="alert" className="mx-auto mb-4 max-w-[900px] text-sm text-[#FCA5A5]">
          {downloadError}
        </p>
      )}

      <div className="resume-preview-frame mx-auto max-w-[900px] rounded-2xl bg-white shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
        <ResumePreview
          formData={formData}
          selectedTemplate={state.resume.template}
          previewId="resume-preview"
          fitToContainer={true}
        />
      </div>
    </main>
  )
}

export default SharedResume
