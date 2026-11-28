"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Writing } from "@/data/writings";

export default function WritingExperience({ writings }: { writings: Writing[] }) {
  const categories = useMemo(() => ["All", ...new Set(writings.map((writing) => writing.category))], [writings]);
  const [activeCategory, setActiveCategory] = useState("All");
  const visible = activeCategory === "All" ? writings : writings.filter((writing) => writing.category === activeCategory);
  const firstWriting = writings[0];

  return (
    <main className="writing-reference-main">
      <header className="writing-reference-hero">
        <p className="writing-reference-kicker"><span>Writings</span><i aria-hidden="true" /></p>
        <h1>Poems, Reflections<br />and <em>Observations.</em></h1>
        <p className="writing-reference-lede">A collection of poems and notes on ideas, experiences, and the way I see the world.</p>
        <div className="writing-reference-actions">
          <a className="writing-button writing-button-aqua" href="#writing-list"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4.5h5.5c1 0 1.5.7 1.5 1.5v10c0-.9-.7-1.5-1.5-1.5H3v-10Zm14 0h-5.5c-1 0-1.5.7-1.5 1.5v10c0-.9.7-1.5 1.5-1.5H17v-10Z"/></svg>Browse Writings <span aria-hidden="true">→</span></a>
          {firstWriting && <Link className="writing-button writing-button-outline" href={`/writing/${firstWriting.slug}`}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M15.5 3.5C8 3.5 3.5 7 3.5 12a4.5 4.5 0 0 0 4.5 4.5c5 0 7.5-5 7.5-13Z"/><path d="M4.5 16c2-3.5 4.5-5.5 8-7"/></svg>Start Reading</Link>}
        </div>
      </header>

      <div className="writing-filter-row">
        <nav className="writing-category-filter" aria-label="Filter poems by category">
          {categories.map((category) => (
            <button key={category} type="button" className={activeCategory === category ? "is-active" : ""} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>
              {category === "All" ? <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="12" y="3" width="5" height="5" rx="1"/><rect x="3" y="12" width="5" height="5" rx="1"/><rect x="12" y="12" width="5" height="5" rx="1"/></svg> : <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 15.5 15.5 4M6 4h9.5v9.5"/></svg>}
              {category}
            </button>
          ))}
        </nav>
        <span className="writing-count">{String(visible.length).padStart(2, "0")} writings</span>
      </div>

      <section className="writing-reference-grid" id="writing-list" aria-label="Poems" aria-live="polite">
        {visible.map((writing, index) => (
          <Link className="writing-reference-card" href={`/writing/${writing.slug}`} key={writing.slug} style={{ "--writing-image": `url('/writing-scenes/${writing.image}.webp')`, "--page-item": index } as React.CSSProperties}>
            <span className="writing-card-type">Poem</span>
            <h2>{writing.title}</h2>
            <p>{writing.excerpt}</p>
            <span className="writing-card-meta"><span>{writing.category}</span><i aria-hidden="true">·</i><span>{writing.readTime} min read</span></span>
            <span className="writing-card-arrow" aria-hidden="true">→</span>
          </Link>
        ))}
      </section>
    </main>
  );
}
