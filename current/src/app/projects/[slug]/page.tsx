import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SiteHeader } from "@/components/layout/site-header";
import { ProjectCaseStudyContent } from "@/components/projects/project-case-study";
import { StructuredData } from "@/components/seo/structured-data";
import { navigation, profile, projects } from "@/data";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  const pageTitle = `${project.title} Case Study`;
  const title = `${pageTitle} | ${siteConfig.name}`;
  const description = project.summary;
  const url = `/projects/${project.slug}`;
  const media = project.cinematic?.availability === "ready" ? project.cinematic : null;
  const images = media ? [{ url: media.poster, width: media.width, height: media.height, alt: media.alt }] : undefined;
  return {
    title: pageTitle,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, siteName: siteConfig.name, images },
    twitter: { card: images ? "summary_large_image" : "summary", title, description, images },
  };
}

export default async function ProjectCaseStudy({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return <>
    <ScrollProgress />
    <SiteHeader navigation={navigation} initials={profile.initials} homePath="/" contentId={`content-${project.slug}`} />
    <ProjectCaseStudyContent project={project} projects={projects} projectIndex={projects.indexOf(project)} />
    <StructuredData data={{
      "@context": "https://schema.org",
      "@type": "WebPage",
      url: `${siteConfig.url}projects/${project.slug}`,
      name: `${project.title} Case Study`,
      description: project.summary,
      isPartOf: { "@id": `${siteConfig.url}#website` },
    }} />
  </>;
}
