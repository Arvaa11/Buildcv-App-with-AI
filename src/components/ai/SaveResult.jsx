import { useState } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../../context/useAuth"
import { saveAiResult } from "../../utils/cloudResumes"

// =====================================================
// SAVE AN AI RESULT TO THE ACCOUNT
// Becomes "Save again" if the content changes after saving
// (for example when a cover letter is edited).
// =====================================================

function SaveResult({ kind, title, content, disabled = false }) {
  const { enabled, user, loading } = useAuth()

  const [savedSnapshot, setSavedSnapshot] = useState("")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  if (!enabled || loading) return null

  if (!user) {
    return (
      <Link
        to="/login"
        state={{ from: "/ai-tools" }}
        className="text-[12px] font-semibold text-[#4F46E5] hover:underline"
      >
        Log in to save this to your account
      </Link>
    )
  }

  const snapshot = JSON.stringify(content)
  const saved = savedSnapshot === snapshot

  const save = async () => {
    setSaving(true)
    setError("")
    try {
      await saveAiResult({ kind, title, content })
      setSavedSnapshot(snapshot)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3" aria-live="polite">
      <button
        type="button"
        onClick={save}
        disabled={disabled || saving || saved}
        className="rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-3.5 py-2 text-[12px] font-bold text-[#4338CA] hover:bg-[#E0E7FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C7D2FE] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving ? "Saving..." : saved ? "Saved to your account" : "Save to my account"}
      </button>

      {saved && (
        <Link to="/dashboard" className="text-[12px] font-semibold text-[#4F46E5] hover:underline">
          View saved results
        </Link>
      )}

      {error && (
        <span role="alert" className="text-[12px] text-[#B91C1C]">
          {error}
        </span>
      )}
    </div>
  )
}

export default SaveResult
