import { Reveal } from "@/components/animations/reveal";
import { laboratoryProjects, majorProjects } from "@/data";
import { FlagshipProjectShowcase, SecondaryProjectShowcase } from "@/components/projects/project-showcase";

export function FeaturedProjectsSection() {
  return <section id="work" data-chapter className="chapter projects-chapter">
    <div className="container">
      <Reveal><div className="projects-intro"><div><p className="eyebrow">04 / Intelligence in Action</p><h2>Systems that turn complexity into useful intelligence.</h2></div><p>Engineering intelligent systems for real-world challenges.</p></div></Reveal>
      <div className="flagship-projects">
        {majorProjects.map((project, index) => <Reveal key={project.slug} delay={index * 0.04}><FlagshipProjectShowcase project={project} number={index + 1} /></Reveal>)}
      </div>
    </div>
  </section>;
}

export function SecondaryProjectsSection() {
  return <section id="laboratory" data-chapter className="chapter secondary-projects-chapter">
    <div className="container">
      <Reveal><div className="projects-intro"><div><p className="eyebrow">05 / Beyond the Flagship</p><h2>Focused explorations, engineered with the same intent.</h2></div><p>Two supporting projects across retrieval-augmented assistance and machine-learning lifecycle work.</p></div></Reveal>
      <div className="secondary-projects">
        {laboratoryProjects.map((project, index) => <Reveal key={project.slug} delay={index * 0.08}><SecondaryProjectShowcase project={project} number={index + 1} /></Reveal>)}
      </div>
    </div>
  </section>;
}
