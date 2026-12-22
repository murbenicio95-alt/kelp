import type { ReactNode } from "react";
import Link from "next/link";
import { Kel } from "@/components/Kel";
import { es } from "@/messages/es";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-6 px-6 py-12">
      <Link href="/" className="flex flex-col items-center gap-3">
        <Kel label={es.landing.mascotLabel} className="w-20" />
        <span className="font-heading text-3xl font-bold tracking-tight">
          {es.landing.brand}
        </span>
      </Link>
      <div className="w-full rounded-2xl border border-line bg-surface p-6 sm:p-8">
        {children}
      </div>
    </main>
  );
}
