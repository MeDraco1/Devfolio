"use client";

import { useState } from "react";
import Link from "next/link";

type Entry = { content: string };
type Topic = "All" | "Growth" | "Mindset" | "Challenges" | "Life" | "Learning";

const topics: Topic[] = ["All", "Growth", "Mindset", "Challenges", "Life", "Learning"];
const topicsByQuote: Topic[] = ["Life", "Mindset", "Growth", "Challenges", "Learning", "Mindset", "Growth", "Learning", "Challenges", "Growth", "Growth", "Life"];
const scenes = ["lighthouse", "storm", "doorway", "tree", "mountain", "night-sky"];

function TopicIcon({ topic }: { topic: Topic }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (topic === "All") return <svg viewBox="0 0 20 20" aria-hidden="true"><rect {...common} x="3" y="3" width="5" height="5" rx="1"/><rect {...common} x="12" y="3" width="5" height="5" rx="1"/><rect {...common} x="3" y="12" width="5" height="5" rx="1"/><rect {...common} x="12" y="12" width="5" height="5" rx="1"/></svg>;
  if (topic === "Growth") return <svg viewBox="0 0 20 20" aria-hidden="true"><path {...common} d="M16.5 3.5C9 3.5 4 6.8 4 12a4.5 4.5 0 0 0 4.5 4.5C13.7 16.5 16.5 11 16.5 3.5Z"/><path {...common} d="M4.5 16c2.2-3.7 5-5.8 8.3-7.6"/></svg>;
  if (topic === "Mindset") return <svg viewBox="0 0 20 20" aria-hidden="true"><path {...common} d="M2.5 10c2.1-4.9 5.5-4.9 7.5 0s5.4 4.9 7.5 0c-2.1-4.9-5.5-4.9-7.5 0s-5.4 4.9-7.5 0Z"/></svg>;
  if (topic === "Challenges") return <svg viewBox="0 0 20 20" aria-hidden="true"><path {...common} d="m2.5 16 5-9 3 5 2.3-3.5L17.5 16h-15Z"/><path {...common} d="M7.5 7 9 4.5l1.5 2.4"/></svg>;
  if (topic === "Life") return <svg viewBox="0 0 20 20" aria-hidden="true"><circle {...common} cx="10" cy="10" r="3.2"/><path {...common} d="M10 2v2m0 12v2M2 10h2m12 0h2M4.35 4.35l1.4 1.4m8.5 8.5 1.4 1.4m0-11.3-1.4 1.4m-8.5 8.5-1.4 1.4"/></svg>;
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path {...common} d="M10 5.5C8.3 4 5.8 3.8 3 4.8v11c2.8-1 5.3-.8 7  .7m0-11c1.7-1.5 4.2-1.7 7-.7v11c-2.8-1-5.3-.8-7 .7m0-11v11.7"/></svg>;
}

export default function PhilosophyExperience({ entries }: { entries: Entry[] }) {
  const [activeTopic, setActiveTopic] = useState<Topic>("All");
  const quotes = entries.map((entry, index) => ({
    ...entry,
    index,
    topic: topicsByQuote[index] ?? "Mindset",
    scene: scenes[index % scenes.length],
  }));
  const filteredQuotes = activeTopic === "All" ? quotes : quotes.filter((quote) => quote.topic === activeTopic);

  return (
    <main className="philosophy-reference-main">
      <header className="philosophy-reference-hero" id="philosophy-intro">
        <p className="philosophy-reference-kicker"><span>My philosophy</span><i aria-hidden="true" /></p>
        <h1>Ideas, Thoughts<br />and <em>Perspectives.</em></h1>
        <p className="philosophy-reference-lede">A collection of thoughts on growth, uncertainty, habits,<br className="philosophy-desktop-break" /> and the bigger questions in life.</p>
        <div className="philosophy-reference-actions">
          <a className="philosophy-button philosophy-button-gold" href="#philosophy-notes"><TopicIcon topic="Learning" />Read the Notes <span aria-hidden="true">→</span></a>
          <Link className="philosophy-button philosophy-button-outline" href="/philosophy/about">About This Section</Link>
        </div>
      </header>

      <nav className="philosophy-topic-filter" aria-label="Filter notes by topic">
        {topics.map((topic) => (
          <button className={activeTopic === topic ? "is-active" : ""} type="button" key={topic} aria-pressed={activeTopic === topic} onClick={() => setActiveTopic(topic)}>
            <TopicIcon topic={topic} />{topic}
          </button>
        ))}
      </nav>

      <section className="philosophy-reference-grid" id="philosophy-notes" aria-label="Philosophy notes" aria-live="polite">
        {filteredQuotes.map((quote, index) => (
          <article className="philosophy-reference-card" key={quote.index} style={{ "--scene-image": `url('/philosophy-scenes/${quote.scene}.webp')`, "--page-item": index } as React.CSSProperties}>
            <span className="philosophy-reference-quote-mark" aria-hidden="true">“</span>
            <blockquote>{quote.content.replace(/^“|”$/g, "")}</blockquote>
            <footer><span>Note / {String(quote.index + 1).padStart(2, "0")}</span><span className="philosophy-reference-topic"><i aria-hidden="true" />{quote.topic}</span></footer>
          </article>
        ))}
      </section>

    </main>
  );
}
