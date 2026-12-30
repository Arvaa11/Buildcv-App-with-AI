import { useRef, useState } from "react"

// =====================================================
// AI ASSIST
// A button that asks for suggestions and lets the user
// pick one. Nothing is changed until they choose.
// =====================================================

function AiAssist({
  label = "Write with AI",
  busyLabel = "Writing...",
  applyLabel = "Use this version",
  disabledReason = "",
  onRequest,
  onApply,
}) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [options, setOptions] = useState([])
  const requestId = useRef(0)

  const handleRequest = async () => {
    const current = ++requestId.current

    setLoading(true)
    setError("")
    setOptions([])

    // Ignore updates if the user dismissed or re-requested meanwhile
    const normalize = (items) =>
      items.map((item) =>
        typeof item === "string"
          ? { text: item, complete: true }
          : item
      )

    try {
      const result = await onRequest((partial) => {
        if (current === requestId.current) setOptions(normalize(partial))
      })

      if (current !== requestId.current) return

      setOptions(normalize(result))
    } catch (requestError) {
      if (current !== requestId.current) return
      setError(requestError.message)
    } finally {
      if (current === requestId.current) setLoading(false)
    }
  }

  const dismiss = () => {
    requestId.current++
    setOptions([])
    setError("")
    setLoading(false)
  }

  const apply = (option) => {
    onApply(option)
    dismiss()
  }

  return (
    <div className="mt-3">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleRequest}
          disabled={loading || Boolean(disabledReason)}
          className="
            inline-flex items-center gap-2 rounded-lg border
            border-[#C7D2FE] bg-[#EEF2FF] px-3.5 py-2 text-[12px]
            font-bold text-[#4338CA] transition-colors
            hover:bg-[#E0E7FF] focus-visible:outline-none
            focus-visible:ring-4 focus-visible:ring-[#C7D2FE]
            disabled:cursor-not-allowed disabled:opacity-60
          "
        >
          <span aria-hidden="true">✦</span>
          {loading ? busyLabel : label}
        </button>

        {disabledReason && (
          <span className="text-[11px] text-[#718096]">
            {disabledReason}
          </span>
        )}
      </div>

      <div aria-live="polite">
        {error && (
          <p
            role="alert"
            className="
              mt-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2]
              px-3 py-2 text-[12px] leading-5 text-[#B91C1C]
            "
          >
            {error}
          </p>
        )}

        {options.length > 0 && (
          <div className="mt-3 space-y-2.5">
            <p className="text-[11px] font-semibold text-[#475467]">
              Pick a version. Your text only changes if you choose one.
            </p>

            {options.map((option, index) => (
              <div
                key={index}
                className="rounded-xl border border-[#E2E8F0] bg-white p-3.5"
              >
                <p className="whitespace-pre-line text-[13px] leading-6 text-[#1F2937]">
                  {option.text}
                  {!option.complete && (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-[#6366F1] motion-reduce:animate-none"
                    />
                  )}
                </p>

                {option.complete && (
                  <button
                    type="button"
                    onClick={() => apply(option.text)}
                    className="
                      mt-2.5 rounded-lg bg-[#4F46E5] px-3 py-1.5
                      text-[12px] font-bold text-white transition-colors
                      hover:bg-[#4338CA] focus-visible:outline-none
                      focus-visible:ring-4 focus-visible:ring-[#C7D2FE]
                    "
                  >
                    {applyLabel}
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={dismiss}
              className="text-[12px] font-semibold text-[#64748B] hover:text-[#334155]"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default AiAssist
