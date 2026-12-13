"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Project, ProjectVisualization } from "@/types/portfolio";
import "./project-pipeline.css";

type Point = [number, number];

const stagePositions: Record<ProjectVisualization, Point[]> = {
  graph: [[50, 13], [82, 32], [74, 76], [26, 76], [18, 32]],
  pipeline: [],
  vision: [[18, 24], [76, 24], [50, 51], [24, 79], [76, 79]],
  retrieval: [[15, 52], [35, 25], [57, 52], [77, 25], [88, 76]],
  model: [[14, 72], [33, 30], [52, 66], [72, 30], [89, 66]],
};

function connectorPairs(visualization: ProjectVisualization, positions: Point[]) {
  if (visualization === "graph") return positions.map((point) => [[50, 50], point] as const);
  return positions.slice(1).map((point, index) => [positions[index], point] as const);
}

export function ProjectArchitecture({ project, compact = false }: { project: Project; compact?: boolean }) {
  const [selectedStage, setSelectedStage] = useState(project.workflow[0]);
  const reducedMotion = useReducedMotion() ?? false;
  const diagramRef = useRef<HTMLElement>(null);
  const inView = useInView(diagramRef, { amount: 0.2, margin: "80px" });
  const positions = stagePositions[project.visualization];
  const isAnimated = inView && !reducedMotion;

  return (
    <section ref={diagramRef} className={`project-architecture architecture-${project.visualization} ${compact ? "is-compact" : ""} ${isAnimated ? "is-active" : ""}`} aria-label={`${project.title} architecture illustration`}>
      <div className="architecture-caption"><span>Architectural illustration</span><span>{project.domain}</span></div>
      <div className="architecture-canvas">
        {project.visualization !== "pipeline" && <svg className="architecture-connections" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {connectorPairs(project.visualization, positions).map(([from, to], index) => <line key={`${from.join("-")}-${to.join("-")}`} className={selectedStage === project.workflow[index + (project.visualization === "graph" ? 0 : 1)] ? "architecture-line selected" : "architecture-line"} x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} />)}
        </svg>}
        {project.visualization === "graph" ? <span className="architecture-core" aria-hidden="true">GraphRAG</span> : null}
        {project.workflow.map((stage, index) => {
          const point = positions[index];
          const isSelected = stage.id === selectedStage.id;
          return <button type="button" key={stage.id} className={isSelected ? "architecture-node selected" : "architecture-node"} style={point ? { "--stage-x": `${point[0]}%`, "--stage-y": `${point[1]}%` } as CSSProperties : undefined} aria-pressed={isSelected} onClick={() => setSelectedStage(stage)}><span>{String(index + 1).padStart(2, "0")}</span>{stage.label}</button>;
        })}
      </div>
      <div className="architecture-explanation" aria-live="polite"><span>{selectedStage.label}</span><p>{selectedStage.description}</p></div>
    </section>
  );
}
