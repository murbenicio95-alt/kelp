import type { Metadata } from "next";
import Link from "next/link";
import { es } from "@/messages/es";
import { SignupForm } from "./SignupForm";

const t = es.auth;

export const metadata: Metadata = { title: `${t.signup.title} | Kelp` };

export default function SignupPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">{t.signup.title}</h1>
      <SignupForm />
      <p className="mt-6 text-muted">
        {t.signup.haveAccount}{" "}
        <Link
          href="/login"
          className="inline-flex min-h-11 items-center font-semibold text-foreground underline underline-offset-4"
        >
          {t.login.submit}
        </Link>
      </p>
    </>
  );
}
