import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { es } from "@/messages/es";
import { LoginForm } from "./LoginForm";

const t = es.auth;

export const metadata: Metadata = { title: `${t.login.submit} | Kelp` };

type Props = { searchParams: Promise<{ link?: string | string[] }> };

const LinkNotice = async ({ searchParams }: Props) =>
  (await searchParams).link === "invalid" ? (
    <p role="status" className="mt-4 leading-7 text-warning">
      {t.login.invalidLink}
    </p>
  ) : null;

export default function LoginPage({ searchParams }: Props) {
  return (
    <>
      <h1 className="text-3xl font-bold">{t.login.title}</h1>
      <Suspense>
        <LinkNotice searchParams={searchParams} />
      </Suspense>
      <LoginForm />
      <p className="mt-6 text-muted">
        {t.login.newHere}{" "}
        <Link
          href="/signup"
          className="inline-flex min-h-11 items-center font-semibold text-foreground underline underline-offset-4"
        >
          {t.login.startFree}
        </Link>
      </p>
    </>
  );
}
