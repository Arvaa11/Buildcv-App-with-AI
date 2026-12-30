// =====================================================
// FRIENDLY LOGIN / SIGN-UP ERROR MESSAGES
// Supabase's auth messages are written for users, so when
// none of the cases below match, the original reason is
// shown instead of hiding it.
// =====================================================

export function authMessage(error) {
  const message = String(error?.message || "").trim()

  if (/invalid login credentials/i.test(message)) {
    return "Email or password is incorrect."
  }
  if (/email not confirmed/i.test(message)) {
    return "Please confirm your email first. Check your inbox for the link."
  }
  if (/already (been )?registered|already exists/i.test(message)) {
    return "An account with this email already exists. Try logging in."
  }
  if (/password should be at least|weak password|password is too/i.test(message)) {
    return message
  }

  // The built-in Supabase email sender only allows a few emails per hour
  if (
    /email rate limit|error sending (confirmation|recovery|magic)/i.test(message)
  ) {
    return (
      "The confirmation email could not be sent. Supabase's free email service only " +
      "allows a few emails per hour. Wait a while and try again, or turn off " +
      '"Confirm email" in Supabase while testing.'
    )
  }
  if (/rate limit|too many/i.test(message)) {
    return "Too many attempts. Wait a few minutes and try again."
  }

  if (/email address .*invalid|unable to validate email|invalid format/i.test(message)) {
    return "That email address is not accepted. Use a real email address."
  }
  if (/signups? (not allowed|(are |is )?disabled)|signup is disabled/i.test(message)) {
    return "Sign-ups are turned off for this site."
  }
  if (/invalid api key|no api key|apikey|invalid jwt/i.test(message)) {
    return (
      "The site's Supabase key looks wrong. Check VITE_SUPABASE_ANON_KEY " +
      "(and restart the dev server after changing .env)."
    )
  }
  if (/failed to fetch|fetch failed|network|networkerror/i.test(message)) {
    return (
      "Could not reach Supabase. Check your internet connection and that " +
      "VITE_SUPABASE_URL is correct."
    )
  }

  if (message) {
    return `Something went wrong: ${message.slice(0, 200)}`
  }
  return "Something went wrong. Please try again."
}
