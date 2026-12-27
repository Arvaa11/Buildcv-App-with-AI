// =====================================================
// AI CLIENT
// Calls the serverless routes in /api and turns every
// failure into a short message that can be shown to users.
// =====================================================

export async function callAi(route, payload) {
  let response

  try {
    response = await fetch(`/api/${route}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error(
      "Could not reach the AI service. Check your connection and try again."
    )
  }

  const contentType = response.headers.get("content-type") || ""

  // A missing route on a static host returns index.html, not JSON
  if (!contentType.includes("application/json")) {
    throw new Error(
      "The AI service is not available on this deployment yet."
    )
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(
      data.error || "The AI request failed. Try again."
    )
  }

  return data
}
