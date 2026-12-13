"use client";

import dynamic from "next/dynamic";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

const AiSystemScene = dynamic(() => import("./ai-system-scene").then((module) => module.AiSystemScene), { ssr: false });

function Fallback() {
  return <div className="ai-system-fallback" aria-hidden="true"><span /><i /><b /><em /></div>;
}

export function HeroAiSystem({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.08 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!inView || reduced || ready) return;
    let idle = 0;
    let timer = 0;
    function queueScene() {
      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(() => setReady(true), { timeout: 1200 });
      } else {
        timer = window.setTimeout(() => setReady(true), 180);
      }
    }
    if (document.readyState === "complete") queueScene();
    else window.addEventListener("load", queueScene, { once: true });
    return () => {
      window.removeEventListener("load", queueScene);
      if (idle) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
  }, [inView, ready, reduced]);

  return <div ref={ref} className="hero-ai-system" aria-hidden="true">
    <Fallback />
    {ready && inView && !reduced ? <div className="hero-ai-canvas"><AiSystemScene reduced={reduced} /></div> : null}
  </div>;
}
