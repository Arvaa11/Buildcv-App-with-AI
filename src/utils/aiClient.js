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

// =====================================================
// STREAMING
// Reads text as the server sends it, so results appear
// within a couple of seconds instead of after the whole
// answer is finished.
// =====================================================

const STREAM_ERROR_MARK = "\u0001ERROR\u0001"

// onText(textSoFar) is called every time more text arrives.
// idleMs is how long to wait for the NEXT piece before giving up.
export async function streamAi(route, payload, onText, idleMs = 40000) {
  const controller = new AbortController()
  let timer

  const arm = () => {
    clearTimeout(timer)
    timer = setTimeout(() => controller.abort(), idleMs)
  }

  arm()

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

    // Failures that happen before any text is sent come back as JSON
    if (contentType.includes("application/json")) {
      const data = await response.json().catch(() => ({}))
      throw new Error(data.error || "The AI request failed. Try again.")
    }

    // A missing route on a static host returns index.html
    if (!contentType.includes("text/plain")) {
      throw new Error("The AI service is not available on this deployment yet.")
    }

    if (!response.ok) throw new Error("The AI request failed. Try again.")

    const decoder = new TextDecoder()
    let text = ""

    const reader = response.body?.getReader?.()

    if (reader) {
      for (;;) {
        let chunk
        try {
          chunk = await reader.read()
        } catch (error) {
          if (error?.name === "AbortError") throw new Error(TIMEOUT_MESSAGE)
          throw new Error("The connection was interrupted. Try again.")
        }

        if (chunk.done) break

        text += decoder.decode(chunk.value, { stream: true })
        arm()

        const markAt = text.indexOf(STREAM_ERROR_MARK)
        onText(markAt === -1 ? text : text.slice(0, markAt))
      }
      text += decoder.decode()
    } else {
      // Older browsers cannot stream; fall back to the full text
      text = await response.text()
      onText(text)
    }

    const markAt = text.indexOf(STREAM_ERROR_MARK)
    if (markAt !== -1) {
      throw new Error(
        text.slice(markAt + STREAM_ERROR_MARK.length).trim() ||
          "The AI request failed. Try again."
      )
    }

    return text
  } finally {
    clearTimeout(timer)
  }
}

// Splits streamed text into options. The server separates versions
// with a line containing only ===. While streaming, the last option is
// still being written, so it is marked as not complete.
export function parseOptions(text, final = false) {
  const parts = text.split(/\r?\n[ \t]*={3,}[ \t]*(?:\r?\n|$)/)

  return parts
    .map((part, index) => {
      const isLast = index === parts.length - 1
      let cleaned = part
        .trim()
        .replace(/^(?:(?:version|option)\s*\d+\s*[:.)-]\s*|\d+[.)]\s+)/i, "")

      // A half-typed "===" at the very end is not text
      if (isLast && !final) cleaned = cleaned.replace(/\s*=+\s*$/, "")

      return { text: cleaned, complete: final || !isLast }
    })
    .filter((option) => option.text)
    .slice(0, 3)
}
