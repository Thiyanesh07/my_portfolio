"use client";

import { Play, RotateCcw } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { ProjectCinematicMediaConfig } from "@/types/portfolio";
import styles from "./project-cinematic-media.module.css";

type Encoding = "webm" | "mp4";

interface NetworkInformationLike {
  saveData?: boolean;
  addEventListener?: (type: "change", listener: () => void) => void;
  removeEventListener?: (type: "change", listener: () => void) => void;
}

interface NavigatorWithConnection extends Navigator {
  connection?: NetworkInformationLike;
}

type Props = {
  media: ProjectCinematicMediaConfig;
  title: string;
  children: ReactNode;
};

const emptySubscribe = () => () => undefined;

function subscribeToSaveData(callback: () => void) {
  const connection = (navigator as NavigatorWithConnection).connection;
  connection?.addEventListener?.("change", callback);
  return () => connection?.removeEventListener?.("change", callback);
}

function getSaveDataSnapshot() {
  return Boolean((navigator as NavigatorWithConnection).connection?.saveData);
}

export function ProjectCinematicMedia({ media, title, children }: Props) {
  const [encoding, setEncoding] = useState<Encoding | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [status, setStatus] = useState("");

  const video = useRef<HTMLVideoElement>(null);
  const allowStart = useRef(false);
  const playButton = useRef<HTMLButtonElement>(null);
  const descriptionId = useId();

  const prefersReducedMotion = useReducedMotion() ?? false;
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const saveData = useSyncExternalStore(subscribeToSaveData, getSaveDataSnapshot, () => false);

  useEffect(() => {
    const element = video.current;
    if (!element || !encoding) return;

    let active = true;

    function pausePlayback() {
      allowStart.current = false;
      element?.pause();
    }

    function onVisibilityChange() {
      if (document.hidden) pausePlayback();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) pausePlayback();
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    document.addEventListener("visibilitychange", onVisibilityChange);
    element.focus({ preventScroll: true });

    if (allowStart.current && !document.hidden) {
      element.play().catch((error: DOMException) => {
        if (!active || error.name === "AbortError" || element.error) return;
        if (error.name === "NotSupportedError") return;
        setStatus("Playback is paused. Use the video controls to start.");
      });
    }

    return () => {
      active = false;
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      element.pause();
      element.removeAttribute("src");
      element.load();
    };
  }, [encoding]);

  function start() {
    allowStart.current = true;
    setVideoReady(false);
    setHasEnded(false);
    setStatus("Loading film…");
    const supportsVp9 =
      typeof document !== "undefined" &&
      Boolean(document.createElement("video").canPlayType('video/webm; codecs="vp9"'));
    setEncoding(supportsVp9 ? "webm" : "mp4");
  }

  function replay() {
    const element = video.current;
    if (!element) {
      start();
      return;
    }
    allowStart.current = true;
    setHasEnded(false);
    setStatus("Loading film…");
    element.currentTime = 0;
    element.play().catch((error: DOMException) => {
      if (error.name === "AbortError" || element.error) return;
      setStatus("Playback is paused. Use the video controls to replay.");
    });
  }

  function failed() {
    if (encoding === "webm") {
      setVideoReady(false);
      setEncoding("mp4");
      return;
    }
    allowStart.current = false;
    setVideoReady(false);
    setHasEnded(false);
    setEncoding(null);
    setStatus("The film could not load. Its description and interactive architecture remain available.");
    requestAnimationFrame(() => playButton.current?.focus({ preventScroll: true }));
  }

  if (posterFailed) {
    return (
      <div className={styles.fallbackWrap}>
        {children}
        <p className={styles.fallbackNotice} role="status">
          {media.fallback?.unavailableMessage ??
            "The cinematic illustration is unavailable. Explore the interactive architecture."}
        </p>
      </div>
    );
  }

  const defaultModeHint = mounted
    ? prefersReducedMotion
      ? "Static poster default (reduced motion)"
      : saveData
        ? "Static poster default (data saver)"
        : null
    : null;

  return (
    <motion.figure
      className={styles.figure}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.plate} style={{ aspectRatio: media.aspectRatio }}>
        <Image
          fill
          src={media.poster}
          alt={media.alt}
          loading="eager"
          sizes="(max-width: 960px) calc(100vw - 2.5rem), (max-width: 1280px) 52vw, 620px"
          onError={() => setPosterFailed(true)}
        />
        {encoding ? (
          <video
            key={encoding}
            ref={video}
            className={videoReady ? styles.videoVisible : styles.videoHidden}
            controls
            muted
            playsInline
            preload="none"
            tabIndex={0}
            src={media[encoding]}
            aria-label={`${title} conceptual cinematic`}
            aria-describedby={descriptionId}
            onLoadedData={() => setVideoReady(true)}
            onPlaying={() => {
              setVideoReady(true);
              setHasEnded(false);
              setStatus("");
            }}
            onPause={() => {
              allowStart.current = false;
              setStatus("");
            }}
            onWaiting={() => setStatus("Loading film…")}
            onEnded={() => {
              allowStart.current = false;
              setHasEnded(true);
              setStatus("Film ended. Replay using the button or video controls.");
            }}
            onError={failed}
          />
        ) : (
          <div className={styles.posterOverlay}>
            <button
              className={styles.play}
              type="button"
              ref={playButton}
              onClick={start}
              aria-label={`Play ${title} conceptual cinematic, ${media.duration} seconds, silent`}
            >
              <Play size={14} aria-hidden="true" />
              <span>Play film · {media.duration}s</span>
            </button>
          </div>
        )}
      </div>

      <figcaption className={styles.captionBlock}>
        <div className={styles.metaRow}>
          <span className={styles.label}>
            {media.classification} · {media.duration}s · Silent
          </span>
          {defaultModeHint && !encoding ? (
            <span className={styles.modeHint}>{defaultModeHint}</span>
          ) : null}
        </div>
        <p className={styles.caption}>{media.caption}</p>
        <p id={descriptionId} className={styles.description}>
          {media.description}
        </p>
      </figcaption>

      <div className={styles.statusRow}>
        <span className={styles.status} role="status">
          {status}
        </span>
        {hasEnded && encoding ? (
          <button type="button" className={styles.replay} onClick={replay}>
            <RotateCcw size={13} aria-hidden="true" />
            <span>Replay film</span>
          </button>
        ) : null}
      </div>
    </motion.figure>
  );
}
