import { createContext } from "react"

// The login state shared by the whole app (see AuthContext.jsx)
export const AuthState = createContext(null)

// Used when Supabase is not configured: the app works, accounts are off
export const ACCOUNTS_OFF = {
  enabled: false,
  user: null,
  loading: false,
  recovering: false,
  signIn: async () => {},
  signUp: async () => {},
  signOut: async () => {},
  sendPasswordReset: async () => {},
  setNewPassword: async () => {},
}
