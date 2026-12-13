"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { NavigationItem } from "@/types/portfolio";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader({ navigation, initials, homePath = "", contentId = "content" }: { navigation: NavigationItem[]; initials: string; homePath?: string; contentId?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#engineer");
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const navigationId = useId();

  useEffect(() => {
    // Case studies point back to the home chapters and have no current chapter.
    if (homePath) return;
    const sections = [...navigation.map(({ href }) => href), "#contact"]
      .map((href) => document.getElementById(href.slice(1)))
      .filter((section): section is HTMLElement => Boolean(section));
    let frame = 0;
    let previous = "";
    function update() {
      frame = 0;
      const line = Math.max((headerRef.current?.getBoundingClientRect().bottom ?? 0) + 32, window.innerHeight * .24);
      let current: HTMLElement | undefined = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top > line) break;
        current = section;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections.at(-1);
      }
      const hash = current ? `#${current.id}` : "";
      if (hash !== previous) {
        previous = hash;
        setActiveHash(hash);
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const resize = new ResizeObserver(schedule);
    sections.forEach((section) => resize.observe(section));
    const events = ["scroll", "resize", "hashchange", "popstate", "pageshow"] as const;
    events.forEach((event) => window.addEventListener(event, schedule, { passive: true }));
    schedule();
    return () => {
      events.forEach((event) => window.removeEventListener(event, schedule));
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [navigation, homePath]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) firstLinkRef.current?.focus();
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);
  const currentHash = homePath ? "" : activeHash;
  const contactCurrent = currentHash === "#contact" ? "location" : undefined;

  return <>
    <a className="skip-link" href={`#${contentId}`}>Skip to main content</a>
    <header className="site-header" ref={headerRef}>
      <a className="brand" href={`${homePath}#engineer`} aria-label="Thiyanesh D, back to top">
        {initials}
      </a>
      <nav id={navigationId} className={isOpen ? "navigation navigation-open" : "navigation"} aria-label="Primary navigation">
        {navigation.map((item, index) => (
          <a
            key={item.href}
            ref={index === 0 ? firstLinkRef : undefined}
            href={`${homePath}${item.href}`}
            className={currentHash === item.href ? "nav-link nav-link-active" : "nav-link"}
            aria-current={currentHash === item.href ? "location" : undefined}
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}
        <a className={contactCurrent ? "nav-link mobile-contact-link nav-link-active" : "nav-link mobile-contact-link"}
          href={`${homePath}#contact`} aria-current={isOpen ? contactCurrent : undefined} onClick={closeMenu}>Contact</a>
      </nav>
      <div className="header-actions">
        <ThemeToggle />
        <a className="contact-link" href={`${homePath}#contact`} aria-current={contactCurrent} onClick={closeMenu}>
          Contact
        </a>
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-controls={navigationId}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </div>
    </header>
  </>;
}
