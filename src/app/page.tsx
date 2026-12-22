import { Kel } from "@/components/Kel";
import { LazyDailyTipPlayer } from "@/components/LazyDailyTipPlayer";
import { es } from "@/messages/es";

export default function Home() {
  const t = es.landing;

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-20 px-6 py-16 text-center sm:gap-24">
      <header className="flex flex-col items-center gap-6">
        <Kel label={t.mascotLabel} className="bob w-28 sm:w-36" />
        <p className="font-heading text-5xl font-bold tracking-tight sm:text-6xl">
          {t.brand}
        </p>
        <p className="text-2xl font-semibold sm:text-3xl">{t.status}</p>
        <h1 className="max-w-3xl text-4xl leading-tight font-bold tracking-tight text-balance sm:text-6xl sm:leading-tight">
          {t.title}
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-pretty sm:text-xl sm:leading-9">
          {t.intro}
        </p>
        <p className="font-medium">{t.platforms}</p>
        <a
          href="#video"
          className="inline-flex min-h-11 items-center text-lg font-semibold underline decoration-2 underline-offset-8"
        >
          {t.seeHow}
        </a>
      </header>

      <section
        id="video"
        aria-labelledby="video-heading"
        className="scroll-mt-8"
      >
        <h2 id="video-heading" className="mb-6 text-3xl font-bold">
          {t.video.heading}
        </h2>
        <LazyDailyTipPlayer />
      </section>

      <section aria-labelledby="features-heading">
        <h2
          id="features-heading"
          className="text-3xl font-bold text-balance sm:text-4xl"
        >
          {t.featuresHeading}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.map((feature) => (
            <li
              key={feature.title}
              className="flex flex-col rounded-2xl border border-line bg-surface p-6"
            >
              <h3 className="text-xl font-semibold text-balance">
                {feature.title}
              </h3>
              <p className="mt-2 mb-5 leading-7 text-muted">
                {feature.description}
              </p>
              <p className="mt-auto font-semibold">
                {feature.isLater ? t.laterStatus : t.status}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="languages-heading"
        className="rounded-2xl border border-line bg-surface p-6 sm:p-10"
      >
        <h2
          id="languages-heading"
          className="text-3xl font-bold text-balance sm:text-4xl"
        >
          {t.languagesHeading}
        </h2>
        <p className="mt-3 text-lg font-semibold">{t.laterStatus}</p>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3 text-lg text-muted">
          {t.languages.map((language) => (
            <li key={language.code} lang={language.code}>
              {language.label}
            </li>
          ))}
        </ul>
      </section>

      <footer className="flex flex-col items-center gap-3">
        <p className="font-heading text-3xl font-bold">{t.status}</p>
        <p className="max-w-xl text-lg leading-8 text-balance">{t.closing}</p>
      </footer>
    </main>
  );
}
