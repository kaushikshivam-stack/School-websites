import { createClient } from "@supabase/supabase-js";

/**
 * Privileged Supabase Admin client using the service role key.
 * 
 * CRITICAL SECURITY RULES:
 * 1. This file must only be used in server-side contexts.
 * 2. Never import this file into client components or expose it to the browser.
 * 3. SUPABASE_SERVICE_ROLE_KEY bypasses Row Level Security (RLS). Always perform
 *    explicit server-side role and permission checks before executing operations with this client.
 */

export function createAdminClient() {
  if (typeof window !== "undefined") {
    throw new Error(
      "CRITICAL SECURITY VIOLATION: createAdminClient must never be invoked in browser code."
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    console.warn(
      "Supabase admin environment variables (NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY) are not set."
    );
  }

  return createClient(
    supabaseUrl || "https://placeholder-project.supabase.co",
    serviceRoleKey || "placeholder-service-role-key",
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
