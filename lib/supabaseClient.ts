import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

export const createClient = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    console.warn("Supabase environment variables are not set.");
  }

  return createClientComponentClient({
    supabaseUrl: supabaseUrl ?? "http://localhost:8000",
    supabaseKey: supabaseAnonKey ?? "anon-key-placeholder"
  });
};

export const createServerSupabaseClient = async () => {
  const { cookies } = await import("next/headers");
  const { createServerClient } = await import("@supabase/auth-helpers-nextjs");
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  return createServerClient({
    supabaseUrl: supabaseUrl ?? "",
    supabaseKey: supabaseAnonKey ?? "",
    cookies
  });
};
