"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { copy, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { ProjectDetail } from "./project-detail";

export function ProjectModal({
  locale,
  project,
}: {
  locale: Locale;
  project: Project;
}) {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={project.name}
      onClose={() => router.back()}
      className="m-auto max-h-[92dvh] w-[min(96vw,64rem)] overflow-y-auto rounded-3xl border border-[var(--line)] bg-[var(--bg)] p-0 text-[var(--text)] backdrop:bg-black/70"
    >
      <form
        method="dialog"
        className="sticky top-0 z-10 flex justify-end bg-[rgb(7_11_20/0.9)] p-4 backdrop-blur"
      >
        <button className="rounded-full border border-[var(--line)] px-5 py-2.5 hover:border-[var(--blue-soft)]">
          {copy[locale].detail.close}
        </button>
      </form>
      <ProjectDetail locale={locale} project={project} modal />
    </dialog>
  );
}
