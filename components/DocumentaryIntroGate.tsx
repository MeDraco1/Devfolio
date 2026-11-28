"use client";

import { useRef, useState, type ReactNode } from "react";

type DocumentaryIntroGateProps = {
  children: ReactNode;
};

type IntroStage = "ready" | "playing" | "leaving" | "done";

export default function DocumentaryIntroGate({ children }: DocumentaryIntroGateProps) {
  const shellRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stage, setStage] = useState<IntroStage>("ready");
  const [playError, setPlayError] = useState(false);

  const enterDocumentary = () => {
    videoRef.current?.pause();
    setStage("leaving");
    // Restore the normal page layout while the opaque intro still covers it.
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
  };

  const finishReveal = () => setStage("done");

  const playIntro = async () => {
    const shell = shellRef.current;
    const video = videoRef.current;
    if (!shell || !video) return;

    setPlayError(false);
    // Both calls happen directly from the user's click so browsers can allow
    // playback with sound and the fullscreen request.
    const fullscreenRequest = shell.requestFullscreen?.().catch(() => undefined);
    setStage("playing");
    try {
      await video.play();
      await fullscreenRequest;
    } catch {
      setStage("ready");
      setPlayError(true);
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
    }
  };

  return (
    <div
      ref={shellRef}
      className={`documentary-gate-shell${stage === "leaving" || stage === "done" ? " documentary-gate-revealing" : ""}${stage === "done" ? " documentary-gate-done" : ""}`}
    >
      <div className="documentary-gate-content" aria-hidden={stage !== "leaving" && stage !== "done"}>
        {children}
      </div>

      {stage !== "done" && (
        <section
          className={`documentary-intro-gate${stage === "ready" ? "" : " is-playing"}${stage === "leaving" ? " is-leaving" : ""}`}
          aria-label="Documentary introduction"
          onTransitionEnd={(event) => {
            if (stage === "leaving" && event.target === event.currentTarget && event.propertyName === "opacity") {
              void finishReveal();
            }
          }}
        >
          <video
            ref={videoRef}
            className="documentary-gate-video"
            preload="auto"
            playsInline
            poster="/documentary-opening.webp"
            width={1920}
            height={1080}
            onEnded={enterDocumentary}
            aria-label="A 15-second animated introduction to The Documentary of an Unordinary One"
          >
            <source src="/documentary-intro.mp4" type="video/mp4" />
          </video>

          {stage === "ready" ? (
            <div className="documentary-gate-welcome">
              <div className="documentary-gate-brand"><span>D</span> Draco <i>presents</i></div>
              <div className="documentary-gate-title">
                <p>A personal documentary</p>
                <h1>Before the world knows.</h1>
              </div>
              <div className="documentary-gate-actions">
                <button className="documentary-gate-play" onClick={playIntro} type="button">
                  <span aria-hidden="true">▶</span> Play introduction <small>00:15</small>
                </button>
                <button className="documentary-gate-skip" onClick={enterDocumentary} type="button">Skip intro <span aria-hidden="true">↗</span></button>
              </div>
              {playError && <p className="documentary-gate-error" role="alert">Playback didn’t start. Try again, or skip to the documentary.</p>}
              <div className="documentary-gate-foot"><span>Curiosity · Setbacks · Growth</span><span>Sound on for the full experience</span></div>
            </div>
          ) : stage === "playing" ? (
            <button className="documentary-gate-skip documentary-gate-skip-playing" onClick={enterDocumentary} type="button">Skip intro <span aria-hidden="true">↗</span></button>
          ) : null}
        </section>
      )}
    </div>
  );
}
