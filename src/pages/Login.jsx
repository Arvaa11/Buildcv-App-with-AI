import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../context/useAuth"
import { ErrorNote, Field, inputClass } from "../components/ai/shared"

// =====================================================
// LOGIN / SIGN UP / PASSWORD RESET
// =====================================================

const MODES = {
  signin: { title: "Log in", button: "Log in" },
  signup: { title: "Create your account", button: "Create account" },
  reset: { title: "Reset your password", button: "Send reset link" },
}

function Login() {
  const {
    enabled,
    user,
    loading,
    recovering,
    signIn,
    signUp,
    sendPasswordReset,
    setNewPassword,
  } = useAuth()

  const navigate = useNavigate()
  const location = useLocation()
  const destination = location.state?.from || "/dashboard"

  const [mode, setMode] = useState("signin")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")

  // Once logged in (and not in the middle of a password reset), go on
  useEffect(() => {
    if (user && !recovering) navigate(destination, { replace: true })
  }, [user, recovering, destination, navigate])

  const switchMode = (next) => {
    setMode(next)
    setError("")
    setNotice("")
  }

  const submit = async (event) => {
    event.preventDefault()
    setError("")
    setNotice("")

    if (recovering) {
      if (password.length < 8) {
        setError("Use at least 8 characters for your new password.")
        return
      }
      setBusy(true)
      try {
        await setNewPassword(password)
        setPassword("")
        setNotice("Password updated.")
      } catch (requestError) {
        setError(requestError.message)
      } finally {
        setBusy(false)
      }
      return
    }

    if (mode !== "reset" && mode === "signup" && password.length < 8) {
      setError("Use at least 8 characters for your password.")
      return
    }

    setBusy(true)

    try {
      if (mode === "signin") {
        await signIn(email, password)
      } else if (mode === "signup") {
        const { needsConfirmation } = await signUp(email, password)
        if (needsConfirmation) {
          setNotice(
            "Almost done. We sent a confirmation link to your email. Open it, then log in."
          )
          setMode("signin")
          setPassword("")
        }
      } else {
        await sendPasswordReset(email)
        setNotice("If that email has an account, a reset link is on its way.")
      }
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setBusy(false)
    }
  }

  const shell = (children) => (
    <main className="mx-auto flex min-h-[70vh] max-w-md items-start px-4 pb-20 pt-28">
      <div className="w-full rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_3px_16px_rgba(15,23,42,0.035)] sm:p-8">
        {children}
      </div>
    </main>
  )

  if (!enabled) {
    return shell(
      <>
        <h1 className="text-xl font-extrabold text-[#0B1020]">
          Accounts are not set up yet
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#475467]">
          This site is not connected to a database, so saving resumes to an
          account is switched off. You can still build and download resumes.
        </p>
        <Link
          to="/builder"
          className="mt-5 inline-flex rounded-xl bg-[#4F46E5] px-5 py-3 text-sm font-bold text-white hover:bg-[#4338CA]"
        >
          Open the builder
        </Link>
      </>
    )
  }

  if (loading) {
    return shell(<p className="text-sm text-[#475467]">Loading...</p>)
  }

  if (recovering) {
    return shell(
      <form onSubmit={submit} className="space-y-4">
        <h1 className="text-xl font-extrabold text-[#0B1020]">
          Choose a new password
        </h1>
        <Field id="new-password" label="New password" hint="At least 8 characters.">
          <input
            id="new-password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputClass}
          />
        </Field>
        <ErrorNote message={error} />
        {notice && <p className="text-sm font-semibold text-[#166534]">{notice}</p>}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-[#4F46E5] px-5 py-3 text-sm font-bold text-white hover:bg-[#4338CA] disabled:opacity-60"
        >
          {busy ? "Saving..." : "Save new password"}
        </button>
      </form>
    )
  }

  const copy = MODES[mode]

  return shell(
    <form onSubmit={submit} className="space-y-4">
      <h1 className="text-xl font-extrabold text-[#0B1020]">{copy.title}</h1>

      {notice && (
        <p
          role="status"
          className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3 text-[13px] leading-5 text-[#166534]"
        >
          {notice}
        </p>
      )}

      <Field id="auth-email" label="Email">
        <input
          id="auth-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={inputClass}
        />
      </Field>

      {mode !== "reset" && (
        <Field
          id="auth-password"
          label="Password"
          hint={mode === "signup" ? "At least 8 characters." : undefined}
        >
          <input
            id="auth-password"
            type="password"
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputClass}
          />
        </Field>
      )}

      <ErrorNote message={error} />

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-xl bg-[#4F46E5] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C7D2FE] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? "Please wait..." : copy.button}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
        {mode === "signin" && (
          <>
            <button
              type="button"
              onClick={() => switchMode("signup")}
              className="font-semibold text-[#4F46E5] hover:underline"
            >
              Create an account
            </button>
            <button
              type="button"
              onClick={() => switchMode("reset")}
              className="font-semibold text-[#64748B] hover:underline"
            >
              Forgot password?
            </button>
          </>
        )}
        {mode !== "signin" && (
          <button
            type="button"
            onClick={() => switchMode("signin")}
            className="font-semibold text-[#4F46E5] hover:underline"
          >
            Back to log in
          </button>
        )}
      </div>
    </form>
  )
}

export default Login
