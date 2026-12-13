"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export function ScrollOrchestrator() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const triggers = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]")).map(
      (chapter) =>
        ScrollTrigger.create({
          trigger: chapter,
          start: "top 72%",
          end: "bottom 28%",
          onEnter: () => chapter.setAttribute("data-in-view", "true"),
          onEnterBack: () => chapter.setAttribute("data-in-view", "true"),
          onLeave: () => chapter.removeAttribute("data-in-view"),
          onLeaveBack: () => chapter.removeAttribute("data-in-view"),
        }),
    );

    return () => triggers.forEach((trigger) => trigger.kill());
  }, [prefersReducedMotion]);

  return null;
}
