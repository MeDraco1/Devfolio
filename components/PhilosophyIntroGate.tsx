"use client";

import { useRef, useState, type ReactNode } from "react";

type PhilosophyIntroGateProps = {
  children: ReactNode;
};

type IntroStage = "ready" | "playing" | "leaving" | "done";

export default function PhilosophyIntroGate({ children }: PhilosophyIntroGateProps) {
  const shellRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stage, setStage] = useState<IntroStage>("ready");
  const [playError, setPlayError] = useState(false);

  const enterPhilosophy = () => {
    videoRef.current?.pause();
    setStage("leaving");
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
  };

  const playIntro = async () => {
    const shell = shellRef.current;
    const video = videoRef.current;
    if (!shell || !video) return;

    setPlayError(false);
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
    <div ref={shellRef} className={`philosophy-gate-shell${stage === "leaving" || stage === "done" ? " is-revealing" : ""}`}>
      <div className="philosophy-gate-page" aria-hidden={stage !== "leaving" && stage !== "done"}>
        {children}
      </div>

      {stage !== "done" && (
        <section
          className={`philosophy-intro-gate${stage === "leaving" ? " is-leaving" : ""}`}
          aria-label="Philosophy page introduction"
          onTransitionEnd={(event) => {
            if (stage === "leaving" && event.target === event.currentTarget && event.propertyName === "opacity") {
              setStage("done");
            }
          }}
        >
          <video
            ref={videoRef}
            className="philosophy-intro-video"
            preload="auto"
            playsInline
            poster="/philosophy-intro-poster.jpg"
            width={706}
            height={774}
            onEnded={enterPhilosophy}
            aria-label="Philosophy introduction video"
          >
            <source src="/philosophy-intro.mp4" type="video/mp4" />
          </video>
          <div className="philosophy-intro-controls">
            {stage === "ready" ? (
              <>
                <button className="philosophy-intro-play" onClick={playIntro} type="button">
                  <span aria-hidden="true">▶</span> Play
                </button>
                <button className="philosophy-intro-skip" onClick={enterPhilosophy} type="button">Skip</button>
              </>
            ) : stage === "playing" ? (
              <button className="philosophy-intro-skip" onClick={enterPhilosophy} type="button">Skip</button>
            ) : null}
            {playError && <p className="philosophy-intro-error" role="alert">Video playback didn’t start. Please try again or skip.</p>}
          </div>
        </section>
      )}
    </div>
  );
}
