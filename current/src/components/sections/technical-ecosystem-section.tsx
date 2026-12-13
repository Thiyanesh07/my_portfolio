"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { ecosystemDomains, projects } from "@/data";

const desktopPositions = ["north-west", "north-east", "east", "south-east", "south-west", "west"];

export function TechnicalEcosystemSection() {
  const [selectedId, setSelectedId] = useState(ecosystemDomains[0].id);
  const reduced = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.15, margin: "100px" });
  const selected = ecosystemDomains.find((domain) => domain.id === selectedId) ?? ecosystemDomains[0];
  const relatedProjects = projects.filter((project) => selected.projectSlugs.includes(project.slug));

  const selectDomainFromKeyboard = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = ecosystemDomains.length - 1;
    const nextIndex = event.key === "ArrowRight" || event.key === "ArrowDown" ? (index + 1) % ecosystemDomains.length
      : event.key === "ArrowLeft" || event.key === "ArrowUp" ? (index - 1 + ecosystemDomains.length) % ecosystemDomains.length
        : event.key === "Home" ? 0
          : event.key === "End" ? lastIndex
            : null;

    if (nextIndex === null) return;
    event.preventDefault();
    const nextDomain = ecosystemDomains[nextIndex];
    setSelectedId(nextDomain.id);
    document.getElementById(`domain-${nextDomain.id}`)?.focus();
  };

  return <section ref={sectionRef} id="ecosystem" data-chapter className="chapter ecosystem-chapter">
    <div className="container">
      <div className="ecosystem-intro">
        <div><p className="eyebrow">03 / Technical Ecosystem</p><h2>Intelligence is a system.</h2></div>
        <p>Connected technologies. Integrated capabilities.</p>
      </div>
      <div className="ecosystem-layout">
        <div className={inView && !reduced ? "ecosystem-network is-active" : "ecosystem-network"}>
          <svg viewBox="0 0 500 500" className="ecosystem-lines" aria-hidden="true"><g>{desktopPositions.map((position, index) => <line key={position} className={selected.id === ecosystemDomains[index].id ? "network-line selected" : "network-line"} x1="250" y1="250" x2={position.includes("west") ? "110" : position.includes("east") ? "390" : "250"} y2={position.includes("north") ? "115" : position.includes("south") ? "385" : "250"} />)}</g></svg>
          <div className="ecosystem-core" aria-hidden="true"><span>AI</span><small>Engineering</small></div>
          {ecosystemDomains.map((domain, index) => <button type="button" key={domain.id} className={`ecosystem-node ${desktopPositions[index]} ${selected.id === domain.id ? "selected" : ""}`} onClick={() => setSelectedId(domain.id)} aria-label={`Select ${domain.title}`} aria-pressed={selected.id === domain.id}><span>{domain.shortLabel}</span></button>)}
        </div>
        <div className="ecosystem-explorer">
          <div role="tablist" aria-label="Technical domains" className="domain-selector">
            {ecosystemDomains.map((domain, index) => <button type="button" key={domain.id} role="tab" aria-selected={selected.id === domain.id} tabIndex={selected.id === domain.id ? 0 : -1} aria-controls="ecosystem-detail" id={`domain-${domain.id}`} onClick={() => setSelectedId(domain.id)} onKeyDown={(event) => selectDomainFromKeyboard(event, index)} className={selected.id === domain.id ? "domain-tab selected" : "domain-tab"}><span aria-hidden="true">{domain.number}</span>{domain.title}</button>)}
          </div>
          <div id="ecosystem-detail" role="tabpanel" tabIndex={0} aria-labelledby={`domain-${selected.id}`} className="domain-detail">
            <div className="domain-detail-heading"><p className="eyebrow">Domain {selected.number}</p><h3>{selected.title}</h3><p>{selected.description}</p></div>
            <ul className="technology-list" aria-label={`${selected.title} skills`}>{selected.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            <div className="related-projects"><p className="eyebrow">Applied in</p><div>{relatedProjects.map((project) => <Link key={project.slug} href={`/projects/${project.slug}`}>{project.title}<ArrowUpRight size={14} /></Link>)}</div></div>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
