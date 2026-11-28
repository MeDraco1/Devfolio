"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import CursorSwarm from "@/components/CursorSwarm";
import ProjectCard from "@/components/ProjectCard";

type BuildMode = "idle" | "building" | "paused" | "complete";

type BuildStep = {
  section: string;
  targets: string[];
};

const BUILD_STEPS: BuildStep[] = [
  { section: "top", targets: ["nav-brand", "nav-links", "nav-cta", "nav-menu"] },
  { section: "top", targets: ["hero-word", "hero-hello", "hero-title", "hero-role", "hero-intro"] },
  { section: "top", targets: ["hero-portrait", "hero-aside"] },
  { section: "top", targets: ["hero-actions", "hero-footer"] },
  { section: "about", targets: ["about-title", "about-copy"] },
  { section: "about", targets: ["about-orbit"] },
  { section: "work", targets: ["projects-heading"] },
  { section: "project-01", targets: ["project-01", "project-02"] },
  { section: "project-03", targets: ["project-03", "project-04"] },
  { section: "stack", targets: ["stack-title", "skill-groups"] },
  { section: "contact", targets: ["contact-title", "contact-subcopy", "social-links"] },
  { section: "footer", targets: ["footer"] },
];

const ALL_BUILD_IDS = BUILD_STEPS.flatMap((step) => step.targets);
const LAYERS_PER_STEP = 9;
const TOTAL_LAYERS = BUILD_STEPS.length * LAYERS_PER_STEP;

const CURSOR_COLORS = ["#70e6dc", "#b197e5", "#82b5d3", "#d69ab6", "#d8c5f4", "#b5f3ed"];
const CURSOR_LABELS = ["type", "copy", "layout", "color", "motion", "pixels"];
const AUTO_SECTIONS = ["top", "about", "work", "stack", "contact"];

const ORBIT_ROLES = ["Coder", "Writer", "Introvert", "Gamer"];

function AboutOrbit() {
  const [active, setActive] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const startOrbit = () => {
    setRoleIndex(0);
    setActive(true);
  };

  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % ORBIT_ROLES.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [active]);

  return (
      <div
        className={`about-orbit-art${active ? " is-active" : ""}`}
        role="img"
        aria-label="Draco: coder, writer, introvert, and gamer"
        tabIndex={0}
        onPointerEnter={startOrbit}
        onPointerLeave={() => setActive(false)}
        onFocus={startOrbit}
        onBlur={() => setActive(false)}
      >
        <div className="about-orbit-spinner" aria-hidden="true"><i /><i /><i /></div>
        <Image className="about-orbit-logo" src="/draco-mountains-logo.png" alt="" width={144} height={144} />
        {active && <span className={`about-orbit-word orbit-word-position-${roleIndex}`} key={ORBIT_ROLES[roleIndex]} aria-hidden="true">{ORBIT_ROLES[roleIndex]}</span>}
      </div>
  );
}

export default function PortfolioExperience() {
  const [mode, setMode] = useState<BuildMode>("idle");
  const [stepIndex, setStepIndex] = useState<number | null>(null);
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [autoScroll, setAutoScroll] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const autoIndex = useRef(0);

  useEffect(() => {
    setPrefersReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal-on-scroll");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-in-view"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const currentStep = stepIndex === null ? null : BUILD_STEPS[stepIndex] ?? null;
  const activeIds = useMemo(() => new Set(currentStep?.targets ?? []), [currentStep]);
  const revealedSet = useMemo(() => new Set(revealedIds), [revealedIds]);
  const cursorTargets = currentStep?.targets ?? [];
  const isBuilding = mode === "building";
  const isComplete = mode === "complete";

  useEffect(() => {
    if (!isBuilding || stepIndex === null || !currentStep) return;

    document.getElementById(currentStep.section)?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });

    const stepDuration = prefersReducedMotion ? 240 : 1850 / speed;
    const timer = window.setTimeout(() => {
      setRevealedIds((previous) => [...new Set([...previous, ...currentStep.targets])]);
      setProgress((stepIndex + 1) * LAYERS_PER_STEP);

      if (stepIndex + 1 >= BUILD_STEPS.length) {
        setStepIndex(null);
        setMode("complete");
      } else {
        setStepIndex(stepIndex + 1);
      }
    }, stepDuration);

    return () => window.clearTimeout(timer);
  }, [currentStep, isBuilding, prefersReducedMotion, speed, stepIndex]);

  useEffect(() => {
    if (!autoScroll || !isComplete) return;
    const timer = window.setInterval(() => {
      const section = AUTO_SECTIONS[autoIndex.current % AUTO_SECTIONS.length];
      autoIndex.current += 1;
      document.getElementById(section)?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }, 3600);
    return () => window.clearInterval(timer);
  }, [autoScroll, isComplete, prefersReducedMotion]);

  const layer = useCallback((id: string, className = "") => ({
    id,
    className: `build-layer${className ? ` ${className}` : ""}`,
    "data-build-target": "",
    "data-built": String(revealedSet.has(id)),
    "data-active": String(isBuilding && activeIds.has(id)),
  }), [activeIds, isBuilding, revealedSet]);

  const startBuild = useCallback(() => {
    if (mode === "building" || mode === "complete") return;
    window.scrollTo({ top: 0, behavior: "auto" });
    setProgress(0);
    setRevealedIds([]);
    setStepIndex(0);
    setMode("building");
    setAutoScroll(false);
    autoIndex.current = 0;
  }, [mode]);

  const skipBuild = useCallback(() => {
    setProgress(TOTAL_LAYERS);
    setRevealedIds(ALL_BUILD_IDS);
    setStepIndex(null);
    setMode("complete");
  }, []);

  const pauseOrResume = useCallback(() => {
    if (mode === "building") setMode("paused");
    else if (mode === "paused") setMode("building");
    else if (mode === "idle") startBuild();
  }, [mode, startBuild]);

  const replay = useCallback(() => {
    setAutoScroll(false);
    autoIndex.current = 0;
    setProgress(0);
    setRevealedIds([]);
    setStepIndex(null);
    setMode("idle");
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  }, [prefersReducedMotion]);

  const changeSpeed = useCallback(() => {
    setSpeed((current) => current === 3 ? 1 : current + 1);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      const interactive = target instanceof Element && target.closest("button, a, input, textarea");
      if (event.code === "Space" && !interactive && mode !== "complete") {
        event.preventDefault();
        pauseOrResume();
      } else if (event.code === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
      } else if (event.code === "Escape" && mode === "idle") {
        skipBuild();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen, mode, pauseOrResume, skipBuild]);

  const onSkipLink = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    if (!isComplete) {
      event.preventDefault();
      skipBuild();
      window.requestAnimationFrame(() => document.getElementById("main")?.focus({ preventScroll: true }));
    }
  }, [isComplete, skipBuild]);

  return (
    <>
      <a className="skip-link" href="#main" onClick={onSkipLink}>Skip to content</a>

      <div className={`boot-screen${mode !== "idle" ? " boot-screen-hidden" : ""}`} aria-hidden={mode !== "idle"}>
        <div className="boot-cluster">
          <div className="boot-emblem" aria-hidden="true">
            <div className="boot-orbit"><i /><i /><i /></div>
            <div className="boot-mark">D</div>
          </div>
          <p className="boot-prompt">Press <kbd>Space</kbd> to watch 18 cursors assemble this portfolio.</p>
          <div className="boot-actions">
            <button className="boot-start" type="button" onClick={startBuild}>Begin the build <span aria-hidden="true">↗</span></button>
            <button className="boot-skip" type="button" onClick={skipBuild}>Skip the animation</button>
          </div>
        </div>
      </div>

      <div className={`portfolio-page${mode === "idle" ? " page-idle" : ""}`}>
        <header className="site-header">
          <div {...layer("nav-brand", "brand-layer")}>
            <a className="brand" href="#top" aria-label={`${portfolio.name}, home`}>
              <span className="brand-mark">D</span><span>{portfolio.name}</span>
            </a>
          </div>
          <nav {...layer("nav-links", `site-nav${isMenuOpen ? " is-open" : ""}`)} id="site-navigation" aria-label="Main navigation">
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#work" onClick={() => setIsMenuOpen(false)}>Projects</a>
            <a href="/documentary" onClick={() => setIsMenuOpen(false)}>Documentary</a>
            <a href="/philosophy" onClick={() => setIsMenuOpen(false)}>Philosophy</a>
            <a href="/writing" onClick={() => setIsMenuOpen(false)}>Writing</a>
            <a href="/skills" onClick={() => setIsMenuOpen(false)}>Skills</a>
            <a {...layer("nav-cta", "nav-cta")} href="/contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </nav>
          <button {...layer("nav-menu", "menu-toggle")} type="button" aria-controls="site-navigation" aria-expanded={isMenuOpen} aria-label={isMenuOpen ? "Close navigation" : "Open navigation"} onClick={() => setIsMenuOpen((open) => !open)}>
            <span aria-hidden="true">{isMenuOpen ? "×" : "☰"}</span>
          </button>
        </header>

        <main id="main" tabIndex={-1} aria-hidden={!isComplete} inert={!isComplete}>
          <section className="hero" id="top" aria-labelledby="hero-title">
            <div className="hero-main">
              <div className="hero-copy">
                <div {...layer("hero-word", "hero-word")}>Your Average Developer</div>
                <p {...layer("hero-hello", "hello")}>Independent developer</p>
                <h1 {...layer("hero-title")}><span>{portfolio.name}</span><i>.</i></h1>
                <p {...layer("hero-role", "hero-role")}>{portfolio.title}</p>
                <p {...layer("hero-intro", "hero-bio")}>{portfolio.shortIntroduction}</p>
                <div {...layer("hero-actions", "hero-actions")}>
                  <a className="button button-accent" href="#work">View selected projects</a>
                  <a className="button button-outline" href={portfolio.socialProfiles[0].url} target="_blank" rel="noreferrer">GitHub</a>
                </div>
              </div>

              <div {...layer("hero-portrait", "hero-portrait")} role="img" aria-label={`${portfolio.name} logo artwork`}>
                <div className="portrait-grid" aria-hidden="true" />
                <div className="portrait-halo" aria-hidden="true" />
                <Image className="portrait-logo" src="/draco-mountains-logo.png" alt="" width={1200} height={1200} priority />
                <span className="portrait-cross cross-a" aria-hidden="true">+</span>
                <span className="portrait-cross cross-b" aria-hidden="true">+</span>
                <div className="portrait-caption"><span>Draco</span><span>Projects & experiments</span></div>
              </div>

              <aside {...layer("hero-aside", "hero-aside")}>
                <h2>Areas of focus</h2>
                <ul>{portfolio.focusAreas.map((area, index) => <li key={area}><span className="focus-index">0{index + 1}</span><span>{area}</span></li>)}</ul>
              </aside>
            </div>

            <div {...layer("hero-footer", "hero-bottom")}>
              <span>Selected work</span>
              <a className="scroll-cue" href="#work">Explore projects <span aria-hidden="true">↓</span></a>
            </div>
          </section>

          <section className="about section-wrap" id="about" aria-labelledby="about-title">
            <div className="about-copy">
              <h2 {...layer("about-title", "display-heading")}>About<br />my work</h2>
              <div {...layer("about-copy", "about-copy-body")}>
                <p className="about-body">{portfolio.introduction}</p>
                <p className="about-body">{portfolio.approach}</p>
              </div>
            </div>
            <div {...layer("about-orbit", "about-side")}><AboutOrbit /></div>
          </section>

          <section className="work section-wrap" id="work" aria-labelledby="projects-heading">
            <h2 {...layer("projects-heading", "display-heading work-heading")}>Selected<br />projects</h2>
            <div className="project-grid">
              {portfolio.projects.map((project) => {
                const id = `project-${project.number}`;
                return <ProjectCard key={project.number} project={project} built={revealedSet.has(id)} active={isBuilding && activeIds.has(id)} />;
              })}
            </div>
          </section>

          <section className="stack section-wrap" id="stack" aria-labelledby="stack-title">
            <h2 {...layer("stack-title", "display-heading")}>Skills &amp;<br />technologies</h2>
            <div {...layer("skill-groups", "skill-groups")}>
              {portfolio.skillGroups.map((group, index) => (
                <section className="skill-group reveal-on-scroll" key={group.title} aria-label={group.title}>
                  <span className="skill-label">0{index + 1}</span><h3>{group.title}</h3>
                  <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </section>
              ))}
            </div>
          </section>

          <section className="contact section-wrap" id="contact" aria-labelledby="contact-title">
            <div className="contact-heading">
              <h2 {...layer("contact-title", "display-heading")}>Connect<br /><span>with me.</span></h2>
              <p {...layer("contact-subcopy")}>I share my work on GitHub and X. Explore my projects or contact me through either profile.</p>
            </div>
            <div {...layer("social-links", "social-links")} aria-label="Social profiles">
              {portfolio.socialProfiles.map((profile) => (
                <a key={profile.label} href={profile.url} target="_blank" rel="noreferrer">
                  <span className="social-symbol" aria-hidden="true">{profile.label === "GitHub" ? "GH" : "X"}</span>
                  <span className="social-copy"><strong>{profile.label}</strong><span>@{profile.username}</span></span>
                </a>
              ))}
            </div>
          </section>
        </main>

        <footer {...layer("footer", "site-footer")}>
          <span className="footer-mark" aria-hidden="true">DR</span>
          <p>Thank you for visiting.</p>
          <a href="/contact-directly">Contact directly</a>
          <a href="#top">Back to top</a>
        </footer>
      </div>

      <CursorSwarm targetIds={isBuilding || mode === "paused" ? cursorTargets : []} active={isBuilding || mode === "paused"} faded={isComplete} paused={mode === "paused"} />

      <div className={`build-hud${mode !== "idle" ? " is-visible" : ""}`} aria-label="Portfolio build controls">
        <div className="hud-dots" aria-hidden="true">{CURSOR_COLORS.slice(2, 6).map((color) => <i key={color} style={{ backgroundColor: color }} />)}</div>
        <span className="hud-label">18 cursors</span>
        <span className="hud-progress">{progress} / {TOTAL_LAYERS} layers</span>
        <div className="hud-track" role="progressbar" aria-label="Portfolio build progress" aria-valuemin={0} aria-valuemax={TOTAL_LAYERS} aria-valuenow={progress}><i style={{ width: `${progress / TOTAL_LAYERS * 100}%` }} /></div>
        <span className="hud-state" aria-live="polite">{mode === "idle" ? "Ready" : mode === "building" ? "Building" : mode === "paused" ? "Paused" : "Done"}</span>
        <button className="hud-button hud-play" type="button" onClick={pauseOrResume} aria-label={mode === "building" ? "Pause build" : mode === "paused" ? "Resume build" : "Start build"} disabled={isComplete}>{mode === "building" ? "Ⅱ" : mode === "complete" ? "✓" : "▶"}</button>
        <button className="hud-button hud-auto" type="button" aria-pressed={autoScroll} onClick={() => { autoIndex.current = 0; setAutoScroll((value) => !value); }} disabled={!isComplete}>Auto</button>
        <button className="hud-button hud-speed" type="button" onClick={changeSpeed} aria-label={`Animation speed: ${speed}×`}>{speed}×</button>
        <button className="hud-button hud-replay" type="button" onClick={replay} aria-label="Replay animation">↻</button>
      </div>
    </>
  );
}
