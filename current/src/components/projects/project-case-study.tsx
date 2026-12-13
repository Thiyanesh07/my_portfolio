import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectArchitecture } from "./project-architecture";
import { ProjectCinematicMedia } from "./project-cinematic-media";
import { ProjectMetrics } from "./project-metrics";
import type { Project } from "@/types/portfolio";

function DetailList({ title, items }: { title: string; items: string[] }) {
  return <section className="case-detail-list"><p className="eyebrow">{title}</p><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></section>;
}

export function ProjectCaseStudyContent({ project, projects, projectIndex }: { project: Project; projects: Project[]; projectIndex: number }) {
  const previousProject = projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const isComprehensive = project.caseStudyFormat === "comprehensive";

  return <main id={`content-${project.slug}`} tabIndex={-1} className="case-study-page">
    <section className={`case-study-hero project-${project.slug}`}>
      <div className="container">
        <Link className="back-link" prefetch={false} href={project.kind === "major" ? "/#work" : "/#laboratory"}><ArrowLeft size={16} /> Back to projects</Link>
        <div className="case-study-hero-grid">
          <div>
            <p className="eyebrow">Case study {String(projectIndex + 1).padStart(2, "0")} / {project.domain}</p>
            <h1>{project.title}</h1>
            <p className="case-study-summary">{project.summary}</p>
            <div className="case-study-actions"><a className="button button-primary" href={project.repositoryUrl} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={17} /></a><a className="case-inline-link" href="#architecture">Explore architecture <ArrowRight size={16} /></a></div>
          </div>
          {project.cinematic?.availability === "ready" ? (
            <ProjectCinematicMedia key={project.slug} media={project.cinematic} title={project.title}>
              <ProjectArchitecture project={project} />
            </ProjectCinematicMedia>
          ) : <ProjectArchitecture project={project} />}
        </div>
      </div>
    </section>

    <div className="container case-study-content">
      <section className="case-study-overview"><div><p className="eyebrow">Project overview</p><h2>From problem framing to an engineering path.</h2></div><p>{project.solution}</p></section>
      <div className="case-problem-solution"><section><p className="eyebrow">Problem</p><p>{project.problem}</p></section><section><p className="eyebrow">Proposed solution</p><p>{project.solution}</p></section></div>

      <section id="architecture" className="case-study-architecture"><div><p className="eyebrow">System architecture</p><h2>Explore the supported workflow.</h2><p>The interactive diagram is a conceptual representation of documented system components; it is not a live service.</p></div><ProjectArchitecture project={project} /></section>

      {isComprehensive ? <>
        {project.contribution ? <section className="case-contribution"><p className="eyebrow">Engineering contribution</p><p>{project.contribution}</p></section> : null}
        <div className="case-study-details"><DetailList title="Implemented system features" items={project.features} /><DetailList title="Architecture components" items={project.architecture} /></div>
        <section className="case-technology"><div><p className="eyebrow">Technology stack</p><h2>Tools in the documented implementation.</h2></div><ul>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul></section>
        {project.metrics?.length || project.evaluation ? <section className="case-evaluation"><div><p className="eyebrow">Evaluation context</p><h2>Evidence, with its boundaries intact.</h2><p>{project.evaluation}</p></div><ProjectMetrics project={project} /></section> : null}
      </> : <>
        <div className="case-study-details"><DetailList title="Documented features" items={project.features} /><DetailList title="Architecture components" items={project.architecture} /></div>
        <section className="case-technology"><div><p className="eyebrow">Technology stack</p><h2>Tools in the documented workflow.</h2></div><ul>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul></section>
      </>}

      <aside className="case-source-note"><p className="eyebrow">Evidence note</p><p>{project.sourceNote}</p></aside>

      <nav className="project-pagination" aria-label="Project case-study navigation"><Link href={`/projects/${previousProject.slug}`}><span>Previous project</span><strong><ArrowLeft size={16} /> {previousProject.title}</strong></Link><Link href={`/projects/${nextProject.slug}`}><span>Next project</span><strong>{nextProject.title} <ArrowRight size={16} /></strong></Link></nav>
    </div>
  </main>;
}
