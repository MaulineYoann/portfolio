import { copy, type Locale } from "@/lib/i18n";

const shapes = [
  "geo-circle left-[8%] top-28 h-40 w-40",
  "right-[10%] top-44 h-24 w-24 rotate-12",
  "geo-circle bottom-10 right-[22%] h-16 w-16",
  "bottom-24 left-[18%] h-px w-40 -rotate-[18deg]",
];

export function Hero({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section className="hero-glow relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pb-14 pt-28 text-center sm:px-8">
      {shapes.map((shape) => (
        <div key={shape} aria-hidden className={`geo ${shape}`} />
      ))}
      <p className="relative text-sm font-medium text-[var(--blue-soft)]">
        {t.heroKicker}
      </p>
      <h1 className="relative mx-auto mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
        {t.heroTitle}
      </h1>
      <p className="relative mx-auto mt-7 max-w-2xl text-balance text-lg leading-8 text-[var(--muted)] sm:text-xl">
        {t.heroText}
      </p>
      <div className="relative mt-10 flex flex-wrap justify-center gap-3">
        <a href="#projects" className="btn-primary">
          {t.seeProjects}
        </a>
        <a href="#contact" className="btn-secondary">
          {t.contactMe}
        </a>
      </div>
      <dl className="relative mx-auto mt-12 grid w-full max-w-3xl grid-cols-3 gap-2 text-left sm:gap-3">
        {t.proof.map(([value, label]) => (
          <div
            key={value}
            className="rounded-2xl border border-[var(--line)] bg-[rgb(14_23_41/0.55)] p-3 sm:p-5"
          >
            <dt className="text-lg font-semibold sm:text-2xl">{value}</dt>
            <dd className="mt-1 text-xs leading-5 text-[var(--muted)] sm:text-sm sm:leading-6">
              {label}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
