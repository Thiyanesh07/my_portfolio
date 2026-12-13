import type { Project } from "@/types/portfolio";

export function ProjectMetrics({ project }: { project: Project }) {
  if (!project.metrics?.length) return null;

  return <dl className="project-metrics">
    {project.metrics.map((metric) => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd><small>{metric.scope === "team" ? "System-level · " : "Project-level · "}{metric.verification.replace("-", " ")}{metric.context ? ` · ${metric.context}` : ""}</small></div>)}
  </dl>;
}
