import { copy, type Locale } from "@/lib/i18n";

export function QuoteSection({ locale }: { locale: Locale }) {
  return (
    <section
      aria-label={locale === "fr" ? "Citation" : "Quote"}
      className="relative overflow-hidden px-5 py-16 text-center sm:px-8"
    >
      <div
        aria-hidden
        className="orb orb-blue left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 opacity-20"
      />
      <div
        aria-hidden
        className="diag left-[12%] top-1/2 hidden w-40 md:block"
      />
      <div
        aria-hidden
        className="diag right-[12%] top-1/2 hidden w-40 md:block"
      />
      <blockquote className="quote relative mx-auto max-w-2xl text-balance text-xl leading-relaxed text-[var(--blue-soft)] sm:text-2xl">
        {copy[locale].quote}
      </blockquote>
    </section>
  );
}

export function AboutSection({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden px-5 py-20 sm:px-8"
    >
      <div
        aria-hidden
        className="orb orb-cyan -right-20 bottom-0 h-72 w-72 opacity-20"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.25fr_1fr]">
        <div>
          <h2 className="section-title">{t.aboutTitle}</h2>
          <div aria-hidden className="title-rule" />
          <p className="mt-7 max-w-3xl text-lg leading-8 text-[var(--muted)]">
            {t.about}
          </p>
        </div>
        <div
          aria-hidden
          className="glass relative hidden min-h-72 overflow-hidden rounded-[2rem] md:block"
        >
          <div className="grid-bg absolute inset-0" />
          <div className="orb orb-blue floaty left-10 top-10 h-36 w-36 opacity-45" />
          <div className="geo geo-circle floaty-slow right-10 top-12 h-28 w-28" />
          <div className="geo floaty bottom-10 left-16 h-16 w-16 rotate-12 rounded-2xl" />
          <div className="diag bottom-20 right-8 w-44 -rotate-[20deg]" />
          <div className="dots bottom-8 right-10 h-20 w-28" />
          <p className="quote absolute bottom-8 left-8 text-lg text-[var(--blue-soft)]">
            Paris, React, clarté.
          </p>
        </div>
      </div>
    </section>
  );
}
