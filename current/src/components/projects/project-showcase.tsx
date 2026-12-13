import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectArchitecture } from "./project-architecture";
import { ProjectMetrics } from "./project-metrics";
import type { Project } from "@/types/portfolio";

export function FlagshipProjectShowcase({ project, number }: { project: Project; number: number }) {
  return <article className={`flagship-project project-${project.slug}`}>
    <div className="project-showcase-copy">
      <p className="eyebrow">Project {String(number).padStart(2, "0")} / {project.domain}</p>
      <h3>{project.title}</h3>
      <p className="project-problem"><span>Challenge</span>{project.problem}</p>
      <p className="project-solution"><span>Approach</span>{project.solution}</p>
      {project.contribution ? <p className="project-contribution"><span>Contribution</span>{project.contribution}</p> : null}
      <ul className="project-stack" aria-label={`${project.title} technology stack`}>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
      <ProjectMetrics project={project} />
      <div className="project-showcase-actions">
        <Link className="button button-primary" href={`/projects/${project.slug}`}>Case study <ArrowUpRight size={16} /></Link>
        <a className="button button-secondary" href={project.repositoryUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
      </div>
    </div>
    <ProjectArchitecture project={project} compact />
  </article>;
}

export function SecondaryProjectShowcase({ project, number }: { project: Project; number: number }) {
  return <article className={`secondary-project project-${project.slug}`}>
    <p className="eyebrow">Project {String(number).padStart(2, "0")} / {project.domain}</p>
    <ProjectArchitecture project={project} compact />
    <h3>{project.title}</h3>
    <p>{project.summary}</p>
    <ul className="project-stack" aria-label={`${project.title} technology stack`}>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
    <div className="project-showcase-actions"><Link href={`/projects/${project.slug}`}>View project <ArrowUpRight size={15} /></Link><a href={project.repositoryUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a></div>
  </article>;
}
