import Image from "next/image";
import Link from "next/link";
import { copy, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";

export function ProjectDetail({
  locale,
  project,
  modal = false,
}: {
  locale: Locale;
  project: Project;
  modal?: boolean;
}) {
  const t = copy[locale];
  const p = project[locale];
  const sections = [
    [t.detail.what, p.what],
    [t.detail.problem, p.problem],
    [t.detail.built, p.built],
    [t.detail.how, p.how],
  ] as const;
  return (
    <article className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-8">
      {!modal && (
        <Link
          className="inline-block py-2 text-sm text-[var(--blue-soft)] underline-offset-4 hover:underline"
          href={`/${locale}#projects`}
        >
          {t.detail.back}
        </Link>
      )}
      <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
        {project.name}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">
        {p.short}
      </p>
      {project.image ? (
        <Image
          className="mt-10 w-full rounded-3xl border border-[var(--line)]"
          src={project.image}
          alt={
            locale === "fr"
              ? `Capture du projet ${project.name}`
              : `Screenshot of the ${project.name} project`
          }
          width={1440}
          height={1000}
          sizes="(min-width: 896px) 832px, 100vw"
          priority={!modal}
        />
      ) : (
        <div
          aria-hidden
          className="mt-10 flex h-64 items-center justify-center rounded-3xl border border-[var(--line)] bg-[var(--surface)] text-2xl font-semibold"
        >
          {project.name}
        </div>
      )}
      <div className="mt-12 space-y-10">
        {sections.map(([title, text]) => (
          <section key={title}>
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--muted)]">
              {text}
            </p>
          </section>
        ))}
      </div>
      <ul className="mt-10 flex flex-wrap gap-2" aria-label="Stack">
        {project.stack.map((item) => (
          <li
            key={item}
            className="rounded-full border border-[var(--line)] px-3 py-1 text-sm text-[var(--muted)]"
          >
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap gap-3">
        <a
          className="btn-primary"
          href={project.demo}
          target="_blank"
          rel="noreferrer"
        >
          {t.detail.demo}
        </a>
        <a
          className="btn-secondary"
          href={project.github}
          target="_blank"
          rel="noreferrer"
        >
          {t.detail.github}
        </a>
      </div>
    </article>
  );
}
