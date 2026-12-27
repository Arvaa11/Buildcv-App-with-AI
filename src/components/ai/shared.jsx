// =====================================================
// SHARED PIECES FOR THE AI TOOLS PAGE
// =====================================================

export const inputClass = `
  w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3
  text-sm leading-6 text-[#111827] outline-none transition-all
  placeholder:text-[#718096] hover:border-[#CBD5E1] hover:bg-white
  focus:border-[#6366F1] focus:bg-white focus:ring-4 focus:ring-[#EEF2FF]
`

export function Field({ id, label, hint, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-[12px] font-bold text-[#334155]"
      >
        {label}
      </label>
      {children}
      {hint && (
        <p className="mt-1.5 text-[11px] leading-5 text-[#718096]">{hint}</p>
      )}
    </div>
  )
}

export function RunButton({ loading, disabled, onClick, children, busy }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading || disabled}
      className="
        inline-flex items-center justify-center rounded-xl bg-[#4F46E5]
        px-5 py-3 text-sm font-bold text-white transition-colors
        hover:bg-[#4338CA] focus-visible:outline-none
        focus-visible:ring-4 focus-visible:ring-[#C7D2FE]
        disabled:cursor-not-allowed disabled:opacity-60
      "
    >
      {loading ? busy : children}
    </button>
  )
}

export function ErrorNote({ message }) {
  if (!message) return null
  return (
    <p
      role="alert"
      className="
        rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3
        text-[13px] leading-5 text-[#B91C1C]
      "
    >
      {message}
    </p>
  )
}

export function ScoreBar({ score, label }) {
  const tone =
    score >= 75 ? "#16A34A" : score >= 50 ? "#D97706" : "#DC2626"

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-[12px] font-bold text-[#334155]">{label}</span>
        <span className="text-2xl font-extrabold" style={{ color: tone }}>
          {score}
          <span className="text-sm font-semibold text-[#718096]">/100</span>
        </span>
      </div>
      <div
        role="img"
        aria-label={`${label}: ${score} out of 100`}
        className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#E2E8F0]"
      >
        <div
          className="h-full rounded-full transition-[width] duration-700 motion-reduce:transition-none"
          style={{ width: `${score}%`, backgroundColor: tone }}
        />
      </div>
    </div>
  )
}

export function Chips({ items, tone }) {
  const styles =
    tone === "good"
      ? "border-[#BBF7D0] bg-[#F0FDF4] text-[#166534]"
      : "border-[#FED7AA] bg-[#FFF7ED] text-[#9A3412]"

  if (!items.length) {
    return <p className="text-[12px] text-[#718096]">None found.</p>
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className={`rounded-full border px-3 py-1 text-[12px] font-semibold ${styles}`}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

export function Panel({ title, children }) {
  return (
    <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_3px_16px_rgba(15,23,42,0.035)] sm:p-6">
      {title && (
        <h2 className="mb-4 text-[15px] font-bold text-[#111827]">{title}</h2>
      )}
      {children}
    </section>
  )
}
