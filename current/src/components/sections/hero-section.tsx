"use client";

import { ArrowDownRight } from "lucide-react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/data";
import { HeroAiSystem } from "@/components/three/hero-ai-system";
import { MagneticLink } from "@/components/ui/magnetic-link";

gsap.registerPlugin(ScrollTrigger);
const fade = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } };

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [useOriginal, setUseOriginal] = useState(false);
  const prefersReducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const section = sectionRef.current;
    const context = gsap.context(() => {
      gsap.to(".hero-copy", { yPercent: -8, opacity: 0.72, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.5 } });
      gsap.to(".hero-portrait-frame", { yPercent: -6, scale: 0.98, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.5 } });
      gsap.to(".hero-ai-system", { yPercent: 9, scale: 0.96, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.5 } });
    }, section);
    return () => context.revert();
  }, [prefersReducedMotion]);

  return <section ref={sectionRef} id="engineer" data-chapter className="chapter hero-cinematic">
    <div className="hero-backdrop" aria-hidden="true" />
    <div className="container hero-cinematic-grid">
      <motion.div className="hero-copy" initial={prefersReducedMotion ? false : "hidden"} animate="visible" variants={{ visible: { transition: { staggerChildren: 0.18, delayChildren: 0.05 } } }}>
        <motion.p variants={fade} transition={{ duration: 0.5 }} className="eyebrow">Chapter 01 / The Engineer</motion.p>
        <motion.p variants={fade} transition={{ duration: 0.5 }} className="hero-name">Thiyanesh D.</motion.p>
        <motion.div variants={fade} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="hero-labels"><span>AI systems</span><span>Generative AI</span><span>Engineering</span></motion.div>
        <motion.h1 variants={fade} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>Engineering<br /><em>Intelligence.</em></motion.h1>
        <motion.p variants={fade} transition={{ duration: 0.55 }} className="hero-role">{profile.positioning}</motion.p>
        <motion.p variants={fade} transition={{ duration: 0.55 }} className="hero-description">{profile.introduction}</motion.p>
        <motion.div variants={fade} transition={{ duration: 0.5 }} className="hero-actions">
          <MagneticLink className="button button-primary magnetic-cta" href="#work">Explore My Work <ArrowDownRight size={17} /></MagneticLink>
          <MagneticLink className="button button-secondary magnetic-cta" href="#contact">Let&apos;s Connect</MagneticLink>
        </motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }} className="hero-visual">
        <div
          className="hero-portrait-frame"
          data-transparent-asset={profile.portraitHasTransparentBackground && !useOriginal}
        >
          <Image
            src={useOriginal ? profile.portraitFallbackPath : profile.portraitPath}
            alt="Thiyanesh D"
            fill
            loading="eager"
            fetchPriority={useOriginal ? "auto" : "high"}
            sizes="(max-width: 860px) 86vw, 38vw"
            className="hero-portrait"
            onError={useOriginal ? undefined : () => setUseOriginal(true)}
          />
        </div>
        <HeroAiSystem reduced={prefersReducedMotion} />
      </motion.div>
    </div>
    <a className="hero-scroll-cue" href="#intelligence"><span>Scroll to uncover</span><i aria-hidden="true" /></a>
  </section>;
}
