import Image from "next/image";
import Link from "next/link";
import { copy, type Locale } from "@/lib/i18n";
import { projects } from "@/lib/projects";

export function ProjectsSection({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8"
    >
      <h2 className="section-title">{t.projectsTitle}</h2>
      <p className="section-intro">{t.projectsText}</p>
      <div className="mt-10 space-y-6">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className="card grid overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-soft)] md:grid-cols-2"
          >
            <div className={index % 2 ? "md:order-2" : ""}>
              {project.image ? (
                <Image
                  className="h-full min-h-64 w-full object-cover object-top"
                  src={project.image}
                  alt={
                    locale === "fr"
                      ? `Capture du projet ${project.name}`
                      : `Screenshot of the ${project.name} project`
                  }
                  width={1440}
                  height={1000}
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              ) : (
                <div
                  aria-hidden
                  className="flex h-full min-h-64 items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgb(59_130_246/.35),transparent_55%)] text-2xl font-semibold"
                >
                  {project.name}
                </div>
              )}
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <p className="text-sm text-[var(--blue-soft)]">0{index + 1}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                {project.name}
              </h3>
              <p className="mt-3 text-base leading-7 text-[var(--muted)]">
                {project[locale].short}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[var(--line)] px-3 py-1 text-sm text-[var(--muted)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                className="mt-8 w-fit rounded-full bg-white px-6 py-3 font-medium text-black hover:bg-[var(--blue-soft)]"
                href={`/${locale}/projects/${project.slug}`}
              >
                {t.viewProject}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
