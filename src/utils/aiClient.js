// =====================================================
// AI CLIENT
// Calls the serverless routes in /api and turns every
// failure into a short message that can be shown to users.
// =====================================================

const TIMEOUT_MESSAGE =
  "The AI took too long to respond. Check your internet connection and try again."

export async function callAi(route, payload, timeoutMs = 40000) {
  // Never leave the user waiting forever on a stalled request
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  try {
    let response

    try {
      response = await fetch(`/api/${route}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })
    } catch (error) {
      if (error?.name === "AbortError") throw new Error(TIMEOUT_MESSAGE)
      throw new Error(
        "Could not reach the AI service. Check your connection and try again."
      )
    }

    const contentType = response.headers.get("content-type") || ""

    // A missing route on a static host returns index.html, not JSON
    if (!contentType.includes("application/json")) {
      throw new Error("The AI service is not available on this deployment yet.")
    }

    let data
    try {
      data = await response.json()
    } catch (error) {
      if (error?.name === "AbortError") throw new Error(TIMEOUT_MESSAGE)
      data = {}
    }

    if (!response.ok) {
      throw new Error(data.error || "The AI request failed. Try again.")
    }

    return data
  } finally {
    clearTimeout(timer)
  }
}