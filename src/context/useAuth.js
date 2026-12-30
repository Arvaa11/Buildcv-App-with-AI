import { useContext } from "react"
import { ACCOUNTS_OFF, AuthState } from "./authState"

export function useAuth() {
  return useContext(AuthState) || ACCOUNTS_OFF
}
