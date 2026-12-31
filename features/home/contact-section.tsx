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
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:px-8">
      <div className="hero-glow glass relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:px-10">
        <div aria-hidden className="grid-bg absolute inset-0" />
        <div
          aria-hidden
          className="geo geo-circle geo-dashed floaty-slow -left-10 -top-10 h-40 w-40"
        />
        <div
          aria-hidden
          className="orb orb-cyan floaty -right-8 bottom-0 h-44 w-44 opacity-30"
        />
        <div
          aria-hidden
          className="dots bottom-8 left-10 hidden h-16 w-24 sm:block"
        />
        <h2 className="relative text-3xl font-semibold tracking-tight sm:text-4xl">
          {t.contactTitle}
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-base leading-7 text-[var(--muted)]">
          {t.contactText}
        </p>
        <div className="relative mt-10 flex flex-wrap justify-center gap-3">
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
      </div>
    </section>
  );
}
