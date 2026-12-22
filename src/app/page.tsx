import { Kel } from "@/components/Kel";
import { LazyDailyTipPlayer } from "@/components/LazyDailyTipPlayer";
import { es } from "@/messages/es";

export default function Home() {
  const t = es.landing;

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-16 px-6 py-20">
      <header className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-5">
          <h1 className="text-7xl font-bold tracking-tight text-accent sm:text-9xl">
            {t.title}
          </h1>
          <p className="max-w-xl text-xl leading-8 text-balance sm:text-2xl sm:leading-9">
            {t.tagline}
          </p>
          <p className="font-medium text-muted">{t.status}</p>
        </div>
        <Kel label={t.mascotLabel} className="w-28 shrink-0 sm:w-48" />
      </header>

      <section aria-labelledby="video-heading">
        <h2 id="video-heading" className="mb-6 text-2xl font-semibold">
          {t.video.heading}
        </h2>
        <LazyDailyTipPlayer />
      </section>

      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className="text-2xl font-semibold">
          {t.featuresHeading}
        </h2>
        <ul className="mt-6 grid gap-8 sm:grid-cols-2">
          {t.features.map((feature) => (
            <li key={feature.title} className="border-t border-line pt-5">
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="mt-2 leading-7 text-muted">{feature.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
