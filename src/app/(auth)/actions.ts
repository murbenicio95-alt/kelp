"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { es } from "@/messages/es";
import { createClient } from "@/lib/supabase/server";

const t = es.auth;

export type AuthState = {
  email?: string;
  /** Whether the age box was ticked, to keep it ticked after an error. */
  age?: boolean;
  errors?: { email?: string; password?: string; age?: string };
  formError?: string;
  /** Set when Supabase is waiting for the person to confirm their email. */
  confirmEmail?: boolean;
};

const text = (formData: FormData, name: string) => {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
};

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const errorMessage = (code: string | undefined) => {
  switch (code) {
    case "invalid_credentials":
      return t.errors.invalidCredentials;
    case "email_not_confirmed":
      return t.errors.emailNotConfirmed;
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return t.errors.tooManyAttempts;
    default:
      return t.errors.generic;
  }
};

export async function signUp(
  _previous: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = text(formData, "email").trim();
  const password = text(formData, "password");

  const errors: AuthState["errors"] = {};
  if (!isEmail(email)) errors.email = t.errors.email;
  if (password.length < 8) errors.password = t.errors.password;
  const age = formData.get("age") === "on";
  if (!age) errors.age = t.errors.age;
  if (Object.keys(errors).length > 0) return { email, age, errors };

  const supabase = await createClient();
  if (!supabase) return { email, age, formError: t.errors.notConfigured };

  const origin = (await headers()).get("origin");
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: origin ? { emailRedirectTo: `${origin}/auth/callback` } : {},
  });

  if (error) {
    console.error("Sign up failed:", error.code ?? error.name);
    return { email, age, formError: errorMessage(error.code) };
  }
  if (!data.session) return { email, confirmEmail: true };
  redirect("/survey");
}

export async function logIn(
  _previous: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = text(formData, "email").trim();
  const password = text(formData, "password");

  if (!isEmail(email)) return { email, errors: { email: t.errors.email } };
  if (!password) return { email, formError: t.errors.invalidCredentials };

  const supabase = await createClient();
  if (!supabase) return { email, formError: t.errors.notConfigured };

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    console.error("Log in failed:", error.code ?? error.name);
    return { email, formError: errorMessage(error.code) };
  }
  redirect("/today");
}

export async function logOut() {
  const supabase = await createClient();
  // "local" logs out this device only.
  await supabase?.auth.signOut({ scope: "local" });
  redirect("/login");
}
