import { useCallback, useEffect, useMemo, useState } from "react"
import { getSupabase, isCloudEnabled } from "../lib/supabase"
import { clearCloudResumeId } from "../utils/cloudResumes"
import { authMessage } from "./authMessage"
import { ACCOUNTS_OFF, AuthState } from "./authState"

// =====================================================
// AUTH CONTEXT
// Keeps track of who is logged in. When Supabase is not
// configured, the app still works; accounts are just off.
// =====================================================

export function AuthProvider({ children }) {
  const enabled = isCloudEnabled()

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(enabled)
  const [recovering, setRecovering] = useState(false)

  useEffect(() => {
    const supabase = getSupabase()
    if (!supabase) return undefined

    let active = true

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!active) return
        setUser(data.session?.user ?? null)
        setLoading(false)
      })
      .catch(() => {
        if (active) setLoading(false)
      })

    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return
      setUser(session?.user ?? null)
      if (event === "PASSWORD_RECOVERY") setRecovering(true)
      if (event === "SIGNED_OUT") setRecovering(false)
      setLoading(false)
    })

    return () => {
      active = false
      data.subscription.unsubscribe()
    }
  }, [])

  const signIn = useCallback(async (email, password) => {
    const { error } = await getSupabase().auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    if (error) throw new Error(authMessage(error))
  }, [])

  // Returns { needsConfirmation } so the page can tell people to check email
  const signUp = useCallback(async (email, password) => {
    const { data, error } = await getSupabase().auth.signUp({
      email: email.trim(),
      password,
      options: { emailRedirectTo: `${window.location.origin}/dashboard` },
    })
    if (error) throw new Error(authMessage(error))

    // Supabase hides "already registered" by returning a user with no identities
    if (data.user && data.user.identities?.length === 0) {
      throw new Error(authMessage({ message: "already registered" }))
    }

    return { needsConfirmation: !data.session }
  }, [])

  const signOut = useCallback(async () => {
    // So the next person on this device cannot overwrite your saved resume
    clearCloudResumeId()
    await getSupabase().auth.signOut()
  }, [])

  const sendPasswordReset = useCallback(async (email) => {
    const { error } = await getSupabase().auth.resetPasswordForEmail(
      email.trim(),
      { redirectTo: `${window.location.origin}/login` }
    )
    if (error) throw new Error(authMessage(error))
  }, [])

  const setNewPassword = useCallback(async (password) => {
    const { error } = await getSupabase().auth.updateUser({ password })
    if (error) throw new Error(authMessage(error))
    setRecovering(false)
  }, [])

  const value = useMemo(
    () =>
      enabled
        ? {
            enabled,
            user,
            loading,
            recovering,
            signIn,
            signUp,
            signOut,
            sendPasswordReset,
            setNewPassword,
          }
        : ACCOUNTS_OFF,
    [
      enabled,
      user,
      loading,
      recovering,
      signIn,
      signUp,
      signOut,
      sendPasswordReset,
      setNewPassword,
    ]
  )

  return <AuthState.Provider value={value}>{children}</AuthState.Provider>
}
