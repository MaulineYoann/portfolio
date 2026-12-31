import { notFound } from "next/navigation";
import { ProjectModal } from "@/features/projects/project-modal";
import { isLocale } from "@/lib/i18n";
import { projects } from "@/lib/projects";

export default async function ModalPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <ProjectModal locale={locale} project={project} />;
}
