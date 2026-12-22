import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Kel } from "@/components/Kel";
import { es } from "@/messages/es";

export const metadata: Metadata = { title: `${es.survey.title} | Kelp` };

export default function SurveyLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-6 px-6 py-12">
      <Kel label={es.landing.mascotLabel} className="w-20" />
      <div className="min-h-96 w-full rounded-2xl border border-line bg-surface p-6 sm:p-8">
        {children}
      </div>
    </main>
  );
}
