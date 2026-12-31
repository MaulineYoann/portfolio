import { copy, type Locale } from "@/lib/i18n";

const links = [
  { label: "Email", href: "mailto:mauline.yoann@gmail.com", primary: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yoann-mauline/",
    primary: false,
  },
  { label: "Malt", href: "https://www.malt.fr/profile/yoyaw", primary: false },
  { label: "GitHub", href: "https://github.com/MaulineYoann", primary: false },
];

export function ContactSection({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section
      id="contact"
      className="hero-glow scroll-mt-24 px-5 py-20 text-center sm:px-8"
    >
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {t.contactTitle}
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[var(--muted)]">
        {t.contactText}
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(link.href.startsWith("http")
              ? { target: "_blank", rel: "noreferrer" }
              : {})}
            className={link.primary ? "btn-primary" : "btn-secondary"}
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
