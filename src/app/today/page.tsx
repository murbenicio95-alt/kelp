import { Suspense } from "react";
import type { Metadata } from "next";
import { logOut } from "@/app/(auth)/actions";
import { Kel } from "@/components/Kel";
import { requireUser } from "@/lib/auth";
import { es } from "@/messages/es";

const t = es.today;

export const metadata: Metadata = { title: `${t.title} | Kelp` };

const Account = async () => {
  const user = await requireUser();

  return (
    <>
      <p className="text-muted">{es.auth.email}</p>
      <p className="mt-1 font-medium break-all">{user.email}</p>
      <form action={logOut} className="mt-6">
        <button
          type="submit"
          className="primary-button min-h-11 px-6 font-semibold"
        >
          {es.auth.logOut}
        </button>
      </form>
    </>
  );
};

// Placeholder for the Today screen in docs/screens/01-daily-loop.md. For now it
// only proves that the page needs a session.
export default function TodayPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-6 px-6 py-12 text-center">
      <Kel label={es.landing.mascotLabel} className="bob w-24" />
      <h1 className="text-5xl font-bold">{t.title}</h1>
      <div className="min-h-44 w-full rounded-2xl border border-line bg-surface p-6">
        <Suspense>
          <Account />
        </Suspense>
      </div>
    </main>
  );
}
