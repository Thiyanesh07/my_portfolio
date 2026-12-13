import { ArrowDownRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { aboutNarrative, education } from "@/data";

export function AboutSection() {
  return <section id="intelligence" data-chapter className="chapter about-editorial">
    <div className="container about-editorial-grid">
      <Reveal><div className="about-sticky"><p className="eyebrow">Chapter 02 / Behind the Intelligence</p><h2>Systems thinking, informed by curiosity.</h2><div className="about-architecture" aria-hidden="true"><i /><i /><i /><i /><i /><span /></div><span className="about-mark" aria-hidden="true">02</span></div></Reveal>
      <div className="about-copy">
        {aboutNarrative.map((paragraph, index) => <Reveal key={paragraph} delay={index * 0.08}><p className={index === 0 ? "about-lead" : "about-paragraph"}>{paragraph}</p></Reveal>)}
        <Reveal delay={0.16}><div className="about-details"><div><span>Study</span><strong>{education.qualification}</strong></div><div><span>Institution</span><strong>{education.institution}</strong></div><div><span>Expected</span><strong>{education.period}</strong></div></div></Reveal>
        <Reveal delay={0.2}><a href="#ecosystem" className="about-explore">Explore the technical ecosystem <ArrowDownRight size={17} /></a></Reveal>
      </div>
    </div>
  </section>;
}
