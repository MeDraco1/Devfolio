import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EditorialPage from "@/components/EditorialPage";

export const metadata: Metadata = {
  title: "About Draco | Developer & Creator",
  description:
    "Meet Draco: a developer and creator driven by curiosity, building across software, technology, and creative development.",
};

const technologies = [
  "Python",
  "Java",
  "C++",
  "C#",
  "JavaScript",
  "TypeScript",
  "HTML",
  "CSS",
  "SQL",
];

export default function AboutPage() {
  return (
    <EditorialPage kind="about">
      <main className="about-main">
        <section className="about-hero" aria-labelledby="about-title">
          <div className="about-hero-copy">
            <p className="about-kicker">A little about me</p>
            <h1 id="about-title">Beyond Code.<br /><em>Beyond Ordinary.</em></h1>
            <p className="about-lede">
              I’m Draco — a developer, creator, and technology enthusiast driven by curiosity and the desire to build things that matter.
            </p>
          </div>
          <figure className="about-logo-frame">
            <Image
              src="/draco-mountains-logo.png"
              alt="Draco dragon and wordmark above a misty mountain landscape at sunset"
              width={1024}
              height={1024}
              priority
            />
            <figcaption>Curiosity, turned into things you can explore.</figcaption>
          </figure>
        </section>

        <div className="about-story">
          <section className="about-section about-belief" aria-labelledby="about-belief-title">
            <p className="about-section-label">Why I build</p>
            <div>
              <h2 id="about-belief-title">Ideas should become experiences.</h2>
              <p>
                I believe technology is more than lines of code. It’s a way to turn ideas into experiences, solve problems, and create something that didn’t exist before.
              </p>
              <p>
                My journey revolves around exploring different areas of development, experimenting with new technologies, and continually stretching what I can create.
              </p>
            </div>
          </section>

          <section className="about-section about-work" aria-labelledby="about-work-title">
            <p className="about-section-label">What I do</p>
            <div>
              <h2 id="about-work-title">From concept to something real.</h2>
              <p>
                I work across web development, software engineering, and creative development. From designing digital experiences to building functional applications, I enjoy taking an idea from concept to reality.
              </p>
              <ul className="about-tech-list" aria-label="Technologies I work with">
                {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                <li>And more</li>
              </ul>
            </div>
          </section>

          <section className="about-approach" aria-labelledby="about-approach-title">
            <div className="about-approach-heading">
              <p className="about-section-label">My approach</p>
              <h2 id="about-approach-title">Understand it.<br />Then make it work.</h2>
            </div>
            <div className="about-approach-copy">
              <p>
                I value creativity, precision, and continuous improvement. I don’t believe in limiting myself to one technology or discipline. Every project is a chance to learn something new, approach a problem differently, and improve my craft.
              </p>
              <blockquote>I focus on understanding how things work, not just making them work.</blockquote>
            </div>
          </section>

          <section className="about-section about-beyond" aria-labelledby="about-beyond-title">
            <p className="about-section-label">Beyond development</p>
            <div>
              <h2 id="about-beyond-title">Ideas come from everywhere.</h2>
              <p>
                I’m fascinated by innovation, business, financial markets, and the way ideas evolve into something meaningful. I enjoy exploring different fields, connecting concepts, and finding inspiration in things beyond the screen.
              </p>
            </div>
          </section>

          <section className="about-signoff" aria-labelledby="about-signoff-title">
            <p className="about-section-label">The philosophy</p>
            <h2 id="about-signoff-title">Think independently.<br />Build relentlessly.<br /><em>Stay curious.</em></h2>
            <div>
              <p>
                Draco isn’t just a profile. It’s a reflection of my interests, experiments, ideas, and everything I’m working towards.
              </p>
              <p className="about-last-line">And this is only the beginning.</p>
              <Link className="about-project-link" href="/#work">Explore what I’m building <span aria-hidden="true">↗</span></Link>
            </div>
          </section>
        </div>
      </main>
    </EditorialPage>
  );
}
