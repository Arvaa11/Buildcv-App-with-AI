// =====================================================
// RESUME → PLAIN TEXT FOR AI
// Email, phone, and links are deliberately left out so
// they are never sent to the AI provider.
// =====================================================

const STORAGE_KEY = "buildcv-form-data"

export function readSavedResume() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

const text = (value) => (typeof value === "string" ? value.trim() : "")

export function resumeToText(data) {
  if (!data || typeof data !== "object") return ""

  const personal = data.personal || {}
  const lines = []

  if (text(personal.fullName)) lines.push(`Name: ${text(personal.fullName)}`)
  if (text(personal.jobTitle)) lines.push(`Title: ${text(personal.jobTitle)}`)
  if (text(personal.location)) lines.push(`Location: ${text(personal.location)}`)
  if (text(personal.summary)) lines.push(`\nSUMMARY\n${text(personal.summary)}`)

  const experience = (data.experience || []).filter(
    (item) => text(item.company) || text(item.jobTitle || item.position) || text(item.description)
  )
  if (experience.length) {
    lines.push("\nEXPERIENCE")
    for (const item of experience) {
      const role = text(item.jobTitle || item.position)
      const company = text(item.company)
      const dates = [text(item.startDate), item.current ? "Present" : text(item.endDate)]
        .filter(Boolean)
        .join(" - ")
      lines.push([role, company].filter(Boolean).join(" at ") + (dates ? ` (${dates})` : ""))
      if (text(item.description)) lines.push(text(item.description))
    }
  }

  const education = (data.education || []).filter(
    (item) => text(item.institution) || text(item.degree)
  )
  if (education.length) {
    lines.push("\nEDUCATION")
    for (const item of education) {
      const title = [text(item.degree), text(item.field)].filter(Boolean).join(", ")
      lines.push([title, text(item.institution)].filter(Boolean).join(" - "))
      if (text(item.description)) lines.push(text(item.description))
    }
  }

  const skills = (data.skills || [])
    .map((skill) => (typeof skill === "string" ? skill : skill?.name))
    .filter(Boolean)
  if (skills.length) lines.push(`\nSKILLS\n${skills.join(", ")}`)

  const projects = (data.projects || []).filter(
    (item) => text(item.name) || text(item.description)
  )
  if (projects.length) {
    lines.push("\nPROJECTS")
    for (const item of projects) {
      const tech = text(item.technologies)
      lines.push(text(item.name) + (tech ? ` (${tech})` : ""))
      if (text(item.description)) lines.push(text(item.description))
    }
  }

  const extras = [
    ["CERTIFICATIONS", data.certifications],
    ["ACHIEVEMENTS", data.achievements],
  ]
  for (const [label, section] of extras) {
    if (!section?.enabled) continue
    const names = (section.items || [])
      .map((item) => text(item.name || item.title))
      .filter(Boolean)
    if (names.length) lines.push(`\n${label}\n${names.join("; ")}`)
  }

  return lines.join("\n").trim()
}

// True when there is enough written content to be worth analysing
export function hasResumeContent(data) {
  return resumeToText(data).replace(/\s+/g, " ").length >= 40
}
