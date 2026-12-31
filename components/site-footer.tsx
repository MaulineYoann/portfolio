import { copy, type Locale } from "@/lib/i18n";

const socials = [
  { label: "GitHub", href: "https://github.com/MaulineYoann" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yoann-mauline/" },
  { label: "Malt", href: "https://www.malt.fr/profile/yoyaw" },
];

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-[var(--muted)] sm:px-8">
        <p>{copy[locale].footer}</p>
        <div className="flex gap-2">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="px-2 py-2 hover:text-white"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
