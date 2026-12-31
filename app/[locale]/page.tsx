import { notFound } from "next/navigation";
import { AboutSection, QuoteSection } from "@/features/home/about-section";
import { ContactSection } from "@/features/home/contact-section";
import { Hero } from "@/features/home/hero";
import { ProjectsSection } from "@/features/home/projects-section";
import { SkillsSection } from "@/features/home/skills-section";
import { isLocale } from "@/lib/i18n";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <>
      <Hero locale={locale} />
      <ProjectsSection locale={locale} />
      <QuoteSection locale={locale} />
      <SkillsSection locale={locale} />
      <AboutSection locale={locale} />
      <ContactSection locale={locale} />
    </>
  );
}
