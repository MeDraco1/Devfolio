import type { Metadata } from "next";
import Link from "next/link";
import EditorialPage from "@/components/EditorialPage";
import DocumentaryIntroGate from "@/components/DocumentaryIntroGate";
import { documentary } from "@/data/documentary";
import { documentaryChapters } from "@/data/documentary-chapters";

export const metadata: Metadata = {
  title: "The Documentary | Draco",
  description: "A personal documentary about curiosity, setbacks, growth, and the pursuit of a life beyond the ordinary.",
};

const prologue = documentary.sections.find((section) => section.type === "prologue");
const epilogue = documentary.sections.find((section) => section.type === "epilogue");

export default function DocumentaryPage() {
  return (
    <DocumentaryIntroGate>
      <EditorialPage kind="documentary">
        <main className="documentary-reference-main">
        <section className="documentary-reference-hero" aria-labelledby="documentary-title">
          <div className="documentary-hero-content">
            <p className="documentary-reference-kicker">A personal documentary <span /></p>
            <h1 id="documentary-title">The Documentary of an<br /><em>Unordinary One.</em></h1>
            <p className="documentary-reference-lede">A story about curiosity, setbacks, growth,<br className="documentary-wide-break" /> and the pursuit of a life beyond the ordinary.</p>
            <div className="documentary-hero-actions">
              <a className="documentary-button documentary-button-primary" href="#prologue"><span aria-hidden="true">▶</span> Watch the Documentary</a>
              <a className="documentary-button documentary-button-outline" href="#documentary-chapters"><span aria-hidden="true">☷</span> Explore Chapters</a>
            </div>
            <a className="documentary-scroll-cue" href="#prologue">Scroll to begin <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        {prologue && (
          <section className="documentary-story-row" id="prologue" aria-labelledby="documentary-prologue-title">
            <div className="documentary-story-index"><span>00</span><i /></div>
            <article className="documentary-feature-card">
              <div className="documentary-feature-copy">
                <p className="documentary-section-label">Prologue</p>
                <h2 id="documentary-prologue-title">{prologue.title.replace(/^PROLOGUE:\s*/i, "")}</h2>
                <div className="documentary-scenes">{prologue.scenes.map((scene, index) => <p key={index}>{scene}</p>)}</div>
                <div className="documentary-narration">{prologue.narrator.map((line, index) => <p key={index}>{line}</p>)}</div>
              </div>
              <div className="documentary-feature-image" role="img" aria-label="A young person looking over a city at sunset" />
            </article>
          </section>
        )}

        <section className="documentary-chapter-section" id="documentary-chapters" aria-labelledby="documentary-chapters-title">
          <div className="documentary-section-heading">
            <div><p className="documentary-section-label">The story unfolds</p><h2 id="documentary-chapters-title">Explore the chapters</h2></div>
            <span>01 — 06 <i aria-hidden="true">·</i> In order</span>
          </div>
          <ol className="documentary-chapter-list">
            {documentaryChapters.map((chapter, index) => (
              <li className="documentary-chapter-item" key={chapter.slug} style={{ "--item-index": index } as React.CSSProperties}>
                <Link href={`/documentary/${chapter.slug}`} className="documentary-chapter-link">
                  <span className="documentary-chapter-number">{chapter.number}</span>
                  <span className="documentary-chapter-title"><small>Chapter {chapter.number}</small><strong>{chapter.title.replace(/^Chapter\s+\d+:\s*/i, "")}</strong></span>
                  <span className="documentary-chapter-read">Read chapter <i aria-hidden="true">↗</i></span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {epilogue && (
          <section className="documentary-story-row documentary-epilogue-row" id="epilogue" aria-labelledby="documentary-epilogue-title">
            <div className="documentary-story-index"><span>{epilogue.number}</span><i /></div>
            <article className="documentary-feature-card documentary-epilogue-card">
              <div className="documentary-feature-copy">
                <p className="documentary-section-label">Epilogue</p>
                <h2 id="documentary-epilogue-title">{epilogue.title.replace(/^EPILOGUE:\s*/i, "")}</h2>
                <div className="documentary-scenes">{epilogue.scenes.map((scene, index) => <p key={index}>{scene}</p>)}</div>
                <div className="documentary-narration">{epilogue.narrator.map((line, index) => <p key={index}>{line}</p>)}</div>
                <p className="documentary-closing-scene">{epilogue.closingScene}</p>
                <p className="documentary-closing-line">{epilogue.closingLine}</p>
              </div>
              <div className="documentary-feature-image documentary-epilogue-image" role="img" aria-label="A path across a quiet ridge toward a new sunrise" />
            </article>
          </section>
        )}
        </main>
      </EditorialPage>
    </DocumentaryIntroGate>
  );
}
