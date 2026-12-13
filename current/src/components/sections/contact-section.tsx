import { ArrowUpRight, Code2, Mail, Network } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { profile } from "@/data";
import { CopyEmailButton } from "@/components/ui/copy-email-button";

function ClosingVisual() {
  return <div className="closing-visual" aria-hidden="true"><svg viewBox="0 0 500 260" preserveAspectRatio="none"><path d="M0 24 C150 40 180 218 250 130 C320 42 350 182 500 236" /><path d="M0 130 C120 130 170 58 250 130 C330 202 385 130 500 130" /><path d="M0 236 C145 222 174 44 250 130 C326 216 361 83 500 24" /></svg><span className="closing-core" /><i /><b /><em /></div>;
}

export function ContactSection() {
  return <section id="contact" data-chapter className="chapter contact-chapter">
    <div className="container contact-experience">
      <Reveal><div className="contact-copy"><p className="eyebrow">07 / The Next Chapter</p><h2>Let&apos;s build something intelligent.</h2><p>Open to AI engineering internships, research collaborations and meaningful technical opportunities.</p><div className="contact-primary-actions"><a className="button button-primary" href={`mailto:${profile.email}`}><Mail size={17} /> Email Thiyanesh <ArrowUpRight size={17} /></a><CopyEmailButton email={profile.email} /></div><p className="contact-email">{profile.email}</p></div></Reveal>
      <Reveal delay={0.1}><div className="contact-connection"><ClosingVisual /><div className="contact-socials"><a href={profile.social.github} target="_blank" rel="noreferrer"><Code2 size={18} /> GitHub <ArrowUpRight size={15} /></a><a href={profile.social.linkedin} target="_blank" rel="noreferrer"><Network size={18} /> LinkedIn <ArrowUpRight size={15} /></a></div></div></Reveal>
    </div>
  </section>;
}

export function SiteFooter() {
  return <footer className="site-footer final-footer"><div className="container"><div><strong>{profile.name}</strong><span>{profile.positioning}</span></div><p>Designed with purpose. Engineered with curiosity.</p><div className="footer-links"><a href={profile.social.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href="#engineer">Back to top <ArrowUpRight size={13} /></a></div><small>© 2026 {profile.name}</small></div></footer>;
}
