import { copy, type Locale } from "@/lib/i18n";

export function QuoteSection({ locale }: { locale: Locale }) {
  return (
    <section
      aria-label={locale === "fr" ? "Citation" : "Quote"}
      className="px-5 py-12 text-center sm:px-8"
    >
      <blockquote className="quote mx-auto max-w-2xl text-balance text-xl leading-relaxed text-[var(--blue-soft)] sm:text-2xl">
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
      className="mx-auto max-w-4xl scroll-mt-24 px-5 py-16 sm:px-8"
    >
      <h2 className="section-title">{t.aboutTitle}</h2>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted)]">
        {t.about}
      </p>
    </section>
  );
}
