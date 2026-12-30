import { useState } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../../context/useAuth"
import {
  createResume,
  deriveTitle,
  readCloudResumeId,
  setCloudResumeId,
  updateResume,
} from "../../utils/cloudResumes"

// =====================================================
// SAVE TO ACCOUNT (shown in the builder header)
// Saving is manual, so nothing is ever overwritten
// without the person pressing the button.
// =====================================================

function CloudSave({ formData, template }) {
  const { enabled, user, loading } = useAuth()

  const [cloudId, setCloudId] = useState(readCloudResumeId)
  const [status, setStatus] = useState({ type: "idle", message: "" })

  if (!enabled || loading) return null

  if (!user) {
    return (
      <Link
        to="/login"
        state={{ from: "/builder" }}
        className="hidden rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#334155] hover:bg-[#F8FAFC] sm:inline-flex"
      >
        Log in to save
      </Link>
    )
  }

  const save = async (asCopy) => {
    setStatus({ type: "saving", message: "Saving..." })

    try {
      let saved = null
      let notice = ""

      if (cloudId && !asCopy) {
        saved = await updateResume(cloudId, { data: formData, template })
        if (!saved) notice = " The original was deleted, so this is a new copy."
      }

      if (!saved) {
        saved = await createResume({
          title: deriveTitle(formData, template),
          template,
          data: formData,
        })
      }

      setCloudResumeId(saved.id)
      setCloudId(saved.id)

      const time = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
      setStatus({ type: "saved", message: `Saved at ${time}.${notice}` })
    } catch (error) {
      setStatus({ type: "error", message: error.message })
    }
  }

  const saving = status.type === "saving"

  return (
    <div className="flex items-center gap-2">
      <div className="hidden text-right lg:block" aria-live="polite">
        {status.message && (
          <p
            className={`max-w-[220px] text-[11px] leading-4 ${
              status.type === "error" ? "text-[#B91C1C]" : "text-[#718096]"
            }`}
          >
            {status.message}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => save(false)}
        disabled={saving}
        className="inline-flex items-center rounded-xl bg-[#4F46E5] px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C7D2FE] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving ? "Saving..." : cloudId ? "Save changes" : "Save to account"}
      </button>

      {cloudId && (
        <button
          type="button"
          onClick={() => save(true)}
          disabled={saving}
          className="hidden rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm font-semibold text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-60 xl:inline-flex"
        >
          Save as copy
        </button>
      )}
    </div>
  )
}

export default CloudSave
