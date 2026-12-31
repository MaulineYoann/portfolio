import Link from "next/link";
import { copy, type Locale } from "@/lib/i18n";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const other = locale === "fr" ? "en" : "fr";
  const links = [
    {
      href: `/${locale}#projects`,
      label: t.nav.projects,
      className: "hidden sm:inline",
    },
    {
      href: `/${locale}#skills`,
      label: t.nav.skills,
      className: "hidden sm:inline",
    },
    {
      href: `/${locale}#about`,
      label: t.nav.about,
      className: "hidden md:inline",
    },
    { href: `/${locale}#contact`, label: t.nav.contact, className: "" },
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-[rgb(10_10_12/0.82)] backdrop-blur">
      <nav
        aria-label={
          locale === "fr" ? "Navigation principale" : "Main navigation"
        }
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2.5 py-2 font-semibold tracking-tight"
        >
          <span
            aria-hidden
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#38bdf8,#2563eb)] text-sm font-bold text-white shadow-[0_8px_24px_rgb(37_99_235/0.45)]"
          >
            YM
          </span>
          Yoann Mauline
        </Link>
        <div className="flex items-center gap-2 text-sm text-[var(--muted)] sm:gap-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${link.className} px-2 py-2 hover:text-white`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={`/${other}`}
            hrefLang={other}
            aria-label={
              other === "fr" ? "Passer en français" : "Switch to English"
            }
            className="rounded-full border border-[var(--line)] px-3.5 py-2 font-medium text-white"
          >
            {other.toUpperCase()}
          </Link>
        </div>
      </nav>
    </header>
  );
}
