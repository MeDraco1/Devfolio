"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  ["About", "/#about"],
  ["Projects", "/#work"],
  ["Documentary", "/documentary"],
  ["Philosophy", "/philosophy"],
  ["Writing", "/writing"],
  ["Skills", "/skills"],
] as const;

export default function SiteNavigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="brand-layer">
        <Link className="brand" href="/" aria-label="Draco, home">
          <span className="brand-mark">D</span><span>Draco</span>
        </Link>
      </div>
      <nav className={`site-nav${isMenuOpen ? " is-open" : ""}`} id="site-navigation" aria-label="Main navigation">
        {links.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setIsMenuOpen(false)}>{label}</Link>
        ))}
        <Link className="nav-cta" href="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-controls="site-navigation"
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <span aria-hidden="true">{isMenuOpen ? "×" : "☰"}</span>
      </button>
    </header>
  );
}
