import { createClient } from "@supabase/supabase-js"

// =====================================================
// SUPABASE CONNECTION
// These two values are PUBLIC by design (they ship in the
// browser). Your data is protected by the row-level
// security rules in supabase/schema.sql, not by hiding them.
// Never put the "service_role" key here.
// =====================================================

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

let client = url && key ? createClient(url, key) : null

export function getSupabase() {
  return client
}

// True when the site has been configured with a Supabase project
export function isCloudEnabled() {
  return Boolean(client)
}

// Test seam: lets tests inject a fake client
export function __setSupabaseForTests(fake) {
  client = fake
}
