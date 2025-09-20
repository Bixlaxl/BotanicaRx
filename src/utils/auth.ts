// src/utils/auth.ts
import { supabase } from "../supabaseClient";

export async function signOut() {
  await supabase.auth.signOut();
  window.location.href = "/"; // send back to login
}
