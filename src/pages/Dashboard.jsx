import { useCallback, useEffect, useState } from "react"
import { Link, Navigate, useNavigate } from "react-router-dom"
import { useAuth } from "../context/useAuth"
import ResultView from "../components/cloud/ResultView"
import { ErrorNote, Panel, inputClass } from "../components/ai/shared"
import {
  createResume,
  deleteAiResult,
  deleteResume,
  getResume,
  KIND_LABELS,
  listAiResults,
  listResumes,
  loadResumeIntoBuilder,
  regenerateShareLink,
  setSharing,
  shareUrl,
  startNewResume,
  updateResume,
} from "../utils/cloudResumes"

// =====================================================
// DASHBOARD: saved resumes, sharing, saved AI results
// =====================================================

const formatDate = (value) =>
  new Date(value).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

const smallButton = `
  rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-[12px]
  font-bold text-[#334155] transition-colors hover:bg-[#F1F5F9]
  focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C7D2FE]
  disabled:cursor-not-allowed disabled:opacity-60
`

function ShareBox({ resume, disabled, onToggle, onRegenerate }) {
  const [copied, setCopied] = useState(false)
  const link = shareUrl(resume.share_slug)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // The field is selectable as a fallback
    }
  }

  if (!resume.is_public) {
    return (
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" disabled={disabled} onClick={onToggle} className={smallButton}>
          Create share link
        </button>
        <span className="text-[11px] text-[#718096]">Only you can see this resume.</span>
      </div>
    )
  }

  return (
    <div className="mt-3 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] p-3">
      <p className="text-[12px] font-bold text-[#3730A3]">Anyone with this link can view it</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <input
          readOnly
          aria-label="Share link"
          value={link}
          onFocus={(event) => event.target.select()}
          className={`${inputClass} !w-auto min-w-0 flex-1 !py-2 !text-[12px]`}
        />
        <button type="button" onClick={copy} className={smallButton}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" disabled={disabled} onClick={onToggle} className={smallButton}>
          Stop sharing
        </button>
        <button type="button" disabled={disabled} onClick={onRegenerate} className={smallButton}>
          New link
        </button>
      </div>
      <p className="mt-2 text-[11px] leading-5 text-[#475467]">
        The page shows everything on this resume, including any email or phone number you
        entered. Search engines are asked not to list it. "New link" cancels the old one.
      </p>
    </div>
  )
}

function ResumeCard({ resume, busy, onAction }) {
  const [renaming, setRenaming] = useState(false)
  const [title, setTitle] = useState(resume.title)
  const [confirmingDelete, setConfirmingDelete] = useState(false)

  const submitRename = (event) => {
    event.preventDefault()
    const next = title.trim().slice(0, 120)
    setRenaming(false)
    if (next && next !== resume.title) onAction("rename", resume, next)
    else setTitle(resume.title)
  }

  return (
    <li className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_3px_16px_rgba(15,23,42,0.035)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          {renaming ? (
            <form onSubmit={submitRename} className="flex items-center gap-2">
              <input
                autoFocus
                aria-label="Resume name"
                value={title}
                maxLength={120}
                onChange={(event) => setTitle(event.target.value)}
                className={`${inputClass} !py-2`}
              />
              <button type="submit" className={smallButton}>Save</button>
            </form>
          ) : (
            <h3 className="truncate text-[15px] font-bold text-[#111827]">{resume.title}</h3>
          )}
          <p className="mt-1 text-[12px] capitalize text-[#718096]">
            {resume.template} template · Updated {formatDate(resume.updated_at)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => onAction("open", resume)}
            className="rounded-lg bg-[#4F46E5] px-3.5 py-1.5 text-[12px] font-bold text-white hover:bg-[#4338CA] disabled:opacity-60"
          >
            Open in builder
          </button>
          <button type="button" disabled={busy} onClick={() => setRenaming(true)} className={smallButton}>
            Rename
          </button>
          <button type="button" disabled={busy} onClick={() => onAction("duplicate", resume)} className={smallButton}>
            Duplicate
          </button>
          {confirmingDelete ? (
            <>
              <button
                type="button"
                disabled={busy}
                onClick={() => onAction("delete", resume)}
                className="rounded-lg bg-[#DC2626] px-3 py-1.5 text-[12px] font-bold text-white hover:bg-[#B91C1C]"
              >
                Delete forever
              </button>
              <button type="button" onClick={() => setConfirmingDelete(false)} className={smallButton}>
                Cancel
              </button>
            </>
          ) : (
            <button type="button" disabled={busy} onClick={() => setConfirmingDelete(true)} className={smallButton}>
              Delete
            </button>
          )}
        </div>
      </div>

      <ShareBox
        resume={resume}
        disabled={busy}
        onToggle={() => onAction("share", resume)}
        onRegenerate={() => onAction("regenerate", resume)}
      />
    </li>
  )
}

function SavedResult({ item, onDelete, busy }) {
  const [open, setOpen] = useState(false)
  const [confirming, setConfirming] = useState(false)

  return (
    <li className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-0.5 text-[11px] font-bold text-[#4338CA]">
            {KIND_LABELS[item.kind] || item.kind}
          </span>
          <h3 className="mt-2 truncate text-[15px] font-bold text-[#111827]">
            {item.title || "Untitled"}
          </h3>
          <p className="mt-1 text-[12px] text-[#718096]">Saved {formatDate(item.created_at)}</p>
        </div>

        <div className="flex gap-2">
          <button type="button" onClick={() => setOpen((value) => !value)} className={smallButton}>
            {open ? "Hide" : "View"}
          </button>
          {confirming ? (
            <>
              <button
                type="button"
                disabled={busy}
                onClick={() => onDelete(item)}
                className="rounded-lg bg-[#DC2626] px-3 py-1.5 text-[12px] font-bold text-white hover:bg-[#B91C1C]"
              >
                Delete forever
              </button>
              <button type="button" onClick={() => setConfirming(false)} className={smallButton}>
                Cancel
              </button>
            </>
          ) : (
            <button type="button" disabled={busy} onClick={() => setConfirming(true)} className={smallButton}>
              Delete
            </button>
          )}
        </div>
      </div>

      {open && (
        <div className="mt-4 border-t border-[#E2E8F0] pt-4">
          <ResultView kind={item.kind} content={item.content} />
        </div>
      )}
    </li>
  )
}

function Dashboard() {
  const { enabled, user, loading, signOut } = useAuth()
  const navigate = useNavigate()

  const [tab, setTab] = useState("resumes")
  const [resumes, setResumes] = useState(null)
  const [results, setResults] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  const refresh = useCallback(async () => {
    setError("")
    try {
      const [resumeRows, resultRows] = await Promise.all([listResumes(), listAiResults()])
      setResumes(resumeRows)
      setResults(resultRows)
    } catch (requestError) {
      setError(requestError.message)
      setResumes((current) => current || [])
      setResults((current) => current || [])
    }
  }, [])

  useEffect(() => {
    if (user) refresh()
  }, [user, refresh])

  if (!enabled) return <Navigate to="/login" replace />
  if (loading) {
    return <p className="px-4 pt-32 text-center text-sm text-[#475467]">Loading...</p>
  }
  if (!user) return <Navigate to="/login" state={{ from: "/dashboard" }} replace />

  const run = async (work) => {
    setBusy(true)
    setError("")
    try {
      await work()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setBusy(false)
    }
  }

  const handleResumeAction = (action, resume, value) =>
    run(async () => {
      if (action === "open") {
        const full = await getResume(resume.id)
        if (!full) {
          await refresh()
          throw new Error("That resume no longer exists.")
        }
        loadResumeIntoBuilder(full)
        navigate("/builder")
        return
      }

      if (action === "rename") await updateResume(resume.id, { title: value })
      if (action === "share") await setSharing(resume.id, !resume.is_public)
      if (action === "regenerate") await regenerateShareLink(resume.id)
      if (action === "delete") await deleteResume(resume.id)

      if (action === "duplicate") {
        const full = await getResume(resume.id)
        if (!full) throw new Error("That resume no longer exists.")
        await createResume({
          title: `${full.title} (copy)`.slice(0, 120),
          template: full.template,
          data: full.data,
        })
      }

      await refresh()
    })

  const handleNew = () => {
    startNewResume()
    navigate("/templates")
  }

  const handleDeleteResult = (item) =>
    run(async () => {
      await deleteAiResult(item.id)
      await refresh()
    })

  const tabClass = (id) => `
    rounded-lg px-4 py-2 text-[13px] font-bold transition-colors
    focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C7D2FE]
    ${tab === id ? "bg-[#4F46E5] text-white" : "text-[#475467] hover:bg-[#F1F5F9]"}
  `

  return (
    <main className="mx-auto max-w-4xl px-4 pb-20 pt-28 sm:px-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0B1020]">My account</h1>
          <p className="mt-1 text-sm text-[#475467]">{user.email}</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleNew}
            className="rounded-xl bg-[#4F46E5] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#4338CA]"
          >
            New resume
          </button>
          <button type="button" onClick={signOut} className={`${smallButton} !px-4 !py-2.5 !text-sm`}>
            Log out
          </button>
        </div>
      </header>

      <div role="tablist" aria-label="Account sections" className="mt-8 inline-flex gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1">
        <button type="button" role="tab" aria-selected={tab === "resumes"} onClick={() => setTab("resumes")} className={tabClass("resumes")}>
          Resumes
        </button>
        <button type="button" role="tab" aria-selected={tab === "results"} onClick={() => setTab("results")} className={tabClass("results")}>
          Saved AI results
        </button>
      </div>

      <div className="mt-6 space-y-4" aria-live="polite">
        <ErrorNote message={error} />

        {tab === "resumes" && (
          resumes === null ? (
            <p className="text-sm text-[#475467]">Loading your resumes...</p>
          ) : resumes.length === 0 ? (
            <Panel>
              <p className="text-sm leading-6 text-[#475467]">
                You have no saved resumes yet. Build one, then press "Save to account" at the
                top of the builder.
              </p>
              <Link to="/templates" onClick={startNewResume} className="mt-4 inline-flex rounded-xl bg-[#4F46E5] px-5 py-3 text-sm font-bold text-white hover:bg-[#4338CA]">
                Create a resume
              </Link>
            </Panel>
          ) : (
            <ul className="space-y-4">
              {resumes.map((resume) => (
                <ResumeCard key={resume.id} resume={resume} busy={busy} onAction={handleResumeAction} />
              ))}
            </ul>
          )
        )}

        {tab === "results" && (
          results === null ? (
            <p className="text-sm text-[#475467]">Loading...</p>
          ) : results.length === 0 ? (
            <Panel>
              <p className="text-sm leading-6 text-[#475467]">
                Nothing saved yet. After you create a cover letter, ATS match, or resume review
                in AI Tools, press "Save to my account".
              </p>
              <Link to="/ai-tools" className="mt-4 inline-flex rounded-xl bg-[#4F46E5] px-5 py-3 text-sm font-bold text-white hover:bg-[#4338CA]">
                Open AI Tools
              </Link>
            </Panel>
          ) : (
            <ul className="space-y-4">
              {results.map((item) => (
                <SavedResult key={item.id} item={item} busy={busy} onDelete={handleDeleteResult} />
              ))}
            </ul>
          )
        )}
      </div>
    </main>
  )
}

export default Dashboard
