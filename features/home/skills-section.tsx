import { copy, type Locale } from "@/lib/i18n";
import { skillGroups } from "@/lib/skills";

export function SkillsSection({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section
      id="skills"
      className="mx-auto max-w-4xl scroll-mt-24 px-5 py-16 sm:px-8"
    >
      <h2 className="section-title">{t.skillsTitle}</h2>
      <p className="section-intro">{t.skillsText}</p>
      <div className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {skillGroups.map((group, index) => (
          <details
            key={group.title.en}
            open={index === 0}
            className="group py-2"
          >
            <summary className="flex min-h-14 items-center justify-between gap-4 py-3 text-lg font-medium">
              {group.title[locale]}
              <span
                aria-hidden
                className="text-[var(--blue-soft)] transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <ul className="flex flex-wrap gap-2 pb-6 pt-2">
              {group.items.map(([name, color]) => (
                <li
                  key={name}
                  className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2"
                >
                  <span
                    aria-hidden
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: color }}
                  />
                  {name}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
