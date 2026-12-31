import { copy, type Locale } from "@/lib/i18n";

export function Hero({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section className="hero-glow relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-28 text-center sm:px-8">
      <div aria-hidden className="grid-bg absolute inset-0" />
      <div
        aria-hidden
        className="orb orb-blue floaty -left-16 top-24 h-56 w-56 opacity-35 sm:h-72 sm:w-72"
      />
      <div
        aria-hidden
        className="orb orb-cyan floaty-slow -right-10 top-40 h-44 w-44 opacity-35 sm:h-60 sm:w-60"
      />
      <div
        aria-hidden
        className="geo geo-circle floaty-slow left-[6%] top-28 hidden h-52 w-52 sm:block"
      />
      <div
        aria-hidden
        className="geo geo-circle geo-dashed floaty right-[8%] top-36 h-32 w-32 sm:h-44 sm:w-44"
      />
      <div
        aria-hidden
        className="geo floaty right-[16%] bottom-28 hidden h-20 w-20 rotate-12 rounded-3xl md:block"
      />
      <div
        aria-hidden
        className="geo geo-circle bottom-16 left-[14%] h-16 w-16"
      />
      <div
        aria-hidden
        className="diag left-[4%] top-[30%] w-56 -rotate-[24deg]"
      />
      <div
        aria-hidden
        className="diag bottom-[24%] right-[3%] w-64 rotate-[18deg]"
      />
      <div
        aria-hidden
        className="dots left-[10%] bottom-24 hidden h-24 w-36 sm:block"
      />
      <div
        aria-hidden
        className="dots right-[12%] top-28 hidden h-20 w-28 md:block"
      />
      <p className="rise relative rounded-full border border-[var(--line)] bg-[rgb(20_20_26/0.72)] px-4 py-2 text-sm font-medium text-[var(--blue-soft)] backdrop-blur">
        {t.heroKicker}
      </p>
      <h1 className="rise rise-1 relative mx-auto mt-7 max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
        {t.heroTitle}
      </h1>
      <p className="rise rise-2 relative mx-auto mt-7 max-w-2xl text-balance text-lg leading-8 text-[var(--muted)] sm:text-xl">
        {t.heroText}
      </p>
      <div className="rise rise-3 relative mt-10 flex flex-wrap justify-center gap-3">
        <a href="#projects" className="btn-primary">
          {t.seeProjects}
        </a>
        <a href="#contact" className="btn-secondary">
          {t.contactMe}
        </a>
      </div>
      <dl className="rise rise-3 relative mx-auto mt-12 grid w-full max-w-3xl grid-cols-3 gap-2 text-left sm:gap-3">
        {t.proof.map(([value, label]) => (
          <div key={value} className="glass rounded-2xl p-3 sm:p-5">
            <dt className="text-lg font-semibold text-[var(--blue-soft)] sm:text-2xl">
              {value}
            </dt>
            <dd className="mt-1 text-xs leading-5 text-[var(--muted)] sm:text-sm sm:leading-6">
              {label}
            </dd>
          </div>
        ))}
      </dl>
      <a
        href="#projects"
        aria-label={t.seeProjects}
        className="relative mt-12 flex h-11 w-7 items-start justify-center rounded-full border border-[var(--line)] pt-2"
      >
        <span
          aria-hidden
          className="floaty block h-2 w-2 rounded-full bg-[var(--cyan)]"
        />
      </a>
    </section>
  );
}
