import { getSupabase } from "../lib/supabase"

// =====================================================
// CLOUD RESUMES AND SAVED AI RESULTS
// All access goes through Supabase. The database rules in
// supabase/schema.sql make sure people only reach their
// own rows.
// =====================================================

const FORM_DATA_KEY = "buildcv-form-data"
const TEMPLATE_KEY = "buildcv-template"
const SELECTED_TEMPLATE_KEY = "buildcv-selected-template"
const CLOUD_ID_KEY = "buildcv-cloud-resume-id"

// -----------------------------------------------------
// Which cloud resume the builder is currently editing
// -----------------------------------------------------

export function readCloudResumeId() {
  try {
    return localStorage.getItem(CLOUD_ID_KEY) || ""
  } catch {
    return ""
  }
}

export function setCloudResumeId(id) {
  try {
    localStorage.setItem(CLOUD_ID_KEY, id)
  } catch {
    // Private mode: saving still works, it just will not be remembered
  }
}

export function clearCloudResumeId() {
  try {
    localStorage.removeItem(CLOUD_ID_KEY)
  } catch {
    // ignore
  }
}

// Puts a saved resume into the builder's local storage
export function loadResumeIntoBuilder(resume) {
  localStorage.setItem(FORM_DATA_KEY, JSON.stringify(resume.data || {}))
  localStorage.setItem(TEMPLATE_KEY, resume.template)
  localStorage.setItem(SELECTED_TEMPLATE_KEY, resume.template)
  setCloudResumeId(resume.id)
}

// Starts a blank resume that is not linked to any saved one
export function startNewResume() {
  localStorage.removeItem(FORM_DATA_KEY)
  clearCloudResumeId()
}

export function deriveTitle(formData, template) {
  const name = formData?.personal?.fullName?.trim()
  const role = formData?.personal?.jobTitle?.trim()
  const parts = [name, role].filter(Boolean).join(" - ")
  return (parts || `Untitled ${template || "resume"}`).slice(0, 120)
}

export function shareUrl(slug) {
  return `${window.location.origin}/r/${slug}`
}

// -----------------------------------------------------
// Helpers
// -----------------------------------------------------

function client() {
  const supabase = getSupabase()
  if (!supabase) throw new Error("Accounts are not set up on this site yet.")
  return supabase
}

function friendly(error) {
  const message = String(error?.message || "")

  // Messages written in schema.sql are safe and useful to show
  if (/limit reached/i.test(message)) return message
  if (/jwt|not authenticated|permission denied|row-level security/i.test(message)) {
    return "Please log in again and retry."
  }
  if (/fetch|network|failed to/i.test(message)) {
    return "Could not reach your account. Check your connection and try again."
  }
  return "Could not complete that. Please try again."
}

function unwrap({ data, error }) {
  if (error) {
    const wrapped = new Error(friendly(error))
    wrapped.code = error.code
    throw wrapped
  }
  return data
}

// -----------------------------------------------------
// Resumes
// -----------------------------------------------------

export async function listResumes() {
  return unwrap(
    await client()
      .from("resumes")
      .select("id, title, template, is_public, share_slug, updated_at")
      .order("updated_at", { ascending: false })
  )
}

export async function getResume(id) {
  return unwrap(
    await client().from("resumes").select("*").eq("id", id).maybeSingle()
  )
}

export async function createResume({ title, template, data }) {
  return unwrap(
    await client()
      .from("resumes")
      .insert({ title, template, data })
      .select()
      .single()
  )
}

// Returns null when the resume no longer exists
export async function updateResume(id, patch) {
  return unwrap(
    await client()
      .from("resumes")
      .update(patch)
      .eq("id", id)
      .select()
      .maybeSingle()
  )
}

export async function deleteResume(id) {
  unwrap(await client().from("resumes").delete().eq("id", id))
}

export function setSharing(id, isPublic) {
  return updateResume(id, { is_public: isPublic })
}

// Invalidates the old link and creates a new secret one
export function regenerateShareLink(id) {
  const slug = crypto.randomUUID().replace(/-/g, "")
  return updateResume(id, { share_slug: slug })
}

// For visitors: returns the resume, or null if the link is off or wrong
export async function getSharedResume(slug) {
  const rows = unwrap(
    await client().rpc("get_shared_resume", { p_slug: slug })
  )
  return Array.isArray(rows) && rows.length ? rows[0] : null
}

// -----------------------------------------------------
// Saved AI results (cover letters, ATS matches, reviews)
// -----------------------------------------------------

export const KIND_LABELS = {
  cover_letter: "Cover letter",
  ats_match: "ATS match",
  resume_review: "Resume review",
}

export async function saveAiResult({ kind, title, content }) {
  const resumeId = readCloudResumeId() || null

  const attempt = (resume_id) =>
    client()
      .from("ai_results")
      .insert({ kind, title, content, resume_id })
      .select("id")
      .single()

  let response = await attempt(resumeId)

  // The linked resume was deleted meanwhile: save the result unlinked
  if (response.error?.code === "23503" && resumeId) {
    response = await attempt(null)
  }

  return unwrap(response)
}

export async function listAiResults() {
  return unwrap(
    await client()
      .from("ai_results")
      .select("id, kind, title, content, created_at")
      .order("created_at", { ascending: false })
  )
}

export async function deleteAiResult(id) {
  unwrap(await client().from("ai_results").delete().eq("id", id))
}
