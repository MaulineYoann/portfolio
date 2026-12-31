import Image from "next/image";
import { copy, type Locale } from "@/lib/i18n";
import { skillGroups } from "@/lib/skills";

const monograms: Record<string, string> = {
  "Design system": "DS",
  Accessibilité: "A11y",
  REST: "API",
  SQL: "SQL",
  Codex: "Cx",
};

export function SkillsSection({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 overflow-hidden px-5 py-20 sm:px-8"
    >
      <div
        aria-hidden
        className="orb orb-cyan -left-24 top-10 h-64 w-64 opacity-25"
      />
      <div
        aria-hidden
        className="geo geo-circle geo-dashed right-[6%] top-16 hidden h-36 w-36 md:block"
      />
      <div
        aria-hidden
        className="dots bottom-16 right-[10%] hidden h-20 w-32 lg:block"
      />
      <div className="relative mx-auto max-w-4xl">
        <h2 className="section-title">{t.skillsTitle}</h2>
        <div aria-hidden className="title-rule" />
        <p className="section-intro">{t.skillsText}</p>
        <div className="glass mt-10 rounded-[2rem] px-5 py-2 sm:px-8">
          {skillGroups.map((group, index) => (
            <details
              key={group.title.en}
              open={index === 0}
              className="group border-b border-[var(--line-soft)] py-2 last:border-b-0"
            >
              <summary className="flex min-h-14 items-center justify-between gap-4 py-3 text-lg font-medium">
                {group.title[locale]}
                <span
                  aria-hidden
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--blue-soft)] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <ul className="flex flex-wrap gap-2.5 pb-7 pt-2">
                {group.items.map(([name, color, icon]) => (
                  <li
                    key={name}
                    className="skill-chip flex min-h-12 items-center gap-2.5 rounded-2xl border border-[var(--line)] bg-[rgb(16_16_21/0.85)] py-2 pl-2 pr-4 font-medium"
                  >
                    <span
                      aria-hidden
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        background: `color-mix(in srgb, ${color} 18%, transparent)`,
                        boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${color} 45%, transparent)`,
                      }}
                    >
                      {icon ? (
                        <Image
                          src={`/icons/${icon}.svg`}
                          alt=""
                          width={22}
                          height={22}
                          className="h-[22px] w-[22px]"
                        />
                      ) : (
                        <span
                          className="text-[11px] font-bold"
                          style={{ color }}
                        >
                          {monograms[name] ?? name.slice(0, 2)}
                        </span>
                      )}
                    </span>
                    {name}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
