"use client";

import { useEffect } from "react";
import { es } from "@/messages/es";

const t = es.error;

/** Shown when a page or an action fails in a way nothing else handled. */
export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-12">
      <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <p role="alert" className="text-error">
          {t.message}
        </p>
        <button
          type="button"
          onClick={() => retry()}
          className="primary-button mt-6 min-h-12 w-full px-4 font-semibold"
        >
          {t.retry}
        </button>
      </div>
    </main>
  );
}
