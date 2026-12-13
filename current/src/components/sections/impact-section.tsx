import { ArrowUpRight, Braces, GraduationCap, Trophy } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { achievements, certifications, leadershipExperiences } from "@/data";

const issuerOrder = ["AWS", "IBM", "Cisco"] as const;

export function ImpactSection() {
  return <section id="impact" data-chapter className="chapter impact-chapter">
    <div className="container">
      <Reveal><div className="impact-intro"><div><p className="eyebrow">06 / Progress & Impact</p><h2>Beyond the code.</h2></div><p>Building, competing, leading and continuously learning.</p></div></Reveal>

      <div className="achievement-journey" aria-label="Achievements and competitive experience">
        <div className="impact-section-label"><Trophy size={17} aria-hidden="true" /><span>Achievements & competitive experience</span></div>
        {achievements.map((achievement, index) => <Reveal key={achievement.id} delay={index * 0.07}><article className={`achievement-item achievement-${achievement.id}`}>
          <div className="achievement-marker" aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span></div>
          <div><p className="eyebrow">{achievement.period ?? achievement.category}</p><h3>{achievement.title}</h3><p>{achievement.detail}</p></div>
          <div className="achievement-link">{achievement.relatedProjectSlug ? <Link href={`/projects/${achievement.relatedProjectSlug}`}>Related project <ArrowUpRight size={15} /></Link> : <span>Data structures · algorithms</span>}<small>Résumé-reported</small></div>
        </article></Reveal>)}
      </div>

      <div className="impact-lower-grid">
        <Reveal><section className="leadership-section"><div className="impact-section-label"><Braces size={17} aria-hidden="true" /><span>Leadership & community</span></div><div>{leadershipExperiences.map((experience) => <article key={experience.role}><p className="eyebrow">{experience.period ?? "Technical engagement"}</p><h3>{experience.role}</h3><p>{experience.detail}</p><small>Résumé-reported</small></article>)}</div></section></Reveal>
        <Reveal delay={0.1}><section className="credentials-section"><div className="impact-section-label"><GraduationCap size={17} aria-hidden="true" /><span>Continuous learning</span></div><div className="credential-groups">{issuerOrder.map((issuer) => { const issuerCredentials = certifications.filter((certification) => certification.issuer === issuer); return <div className="credential-group" key={issuer}><p>{issuer}</p><ul>{issuerCredentials.map((credential) => <li key={credential.title}>{credential.verificationUrl ? <a href={credential.verificationUrl} target="_blank" rel="noreferrer">{credential.title}<ArrowUpRight size={13} /></a> : <span>{credential.title}</span>}<small>Résumé-reported</small></li>)}</ul></div>; })}</div></section></Reveal>
      </div>
    </div>
  </section>;
}
