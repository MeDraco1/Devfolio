import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EditorialPage from "@/components/EditorialPage";
import { portfolio } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Skills | Draco",
  description: "Programming, web development, game development, and creative software projects by Draco.",
};

const programming = portfolio.skillGroups.find((group) => group.title === "Languages & data")?.items ?? [];
const web = portfolio.skillGroups.find((group) => group.title === "Web")?.items ?? [];
const engine = portfolio.projects.find((project) => project.name === "2D Game Engine");
const creative = portfolio.projects.filter((project) => ["Font Design Tool", "Music Editor"].includes(project.name));
const technologyList = [...new Set([...programming, ...web, ...(engine?.technologies ?? [])])];

const cards = [
  {
    id: "programming",
    number: "01",
    title: "Programming",
    description: "Languages I use to explore ideas, solve problems, and build software.",
    icon: "/skills-icons/programming.png",
    technologies: programming,
  },
  {
    id: "web-development",
    number: "02",
    title: "Web Development",
    description: "Building web applications with front-end foundations and React.",
    icon: "/skills-icons/web-development.png",
    technologies: web,
  },
  {
    id: "game-development",
    number: "03",
    title: "Game Development",
    description: engine?.description ?? "Exploring the systems behind games and interactive tools.",
    icon: "/skills-icons/game-development.png",
    technologies: [...(engine?.technologies ?? []), "2D Game Engine"],
  },
  {
    id: "creative",
    number: "04",
    title: "Design & Creative",
    description: "Creative software experiments, including tools for type design and music.",
    icon: "/skills-icons/creative.png",
    technologies: creative.map((project) => project.name),
  },
];

export default function SkillsPage() {
  return (
    <EditorialPage kind="skills">
      <main className="skills-reference-main">
        <header className="skills-reference-hero">
          <p className="skills-reference-kicker"><span aria-hidden="true">/</span> Skills &amp; expertise</p>
          <h1>Tools. Skills.<br /><span>Real Experience.</span></h1>
          <p className="skills-reference-lede">A mix of technical skills and hands-on project experience that helps me build, design, and bring ideas to life.</p>
          <div className="skills-side-words" aria-hidden="true"><span>Code</span><span>Create</span><span>Improve</span></div>
        </header>

        <section className="skills-reference-grid" aria-label="Areas of skill">
          {cards.map((card, index) => (
            <article className={`skills-feature-card skills-feature-${card.id}`} key={card.id} style={{ "--card-index": index } as React.CSSProperties}>
              <span className="skills-feature-number">{card.number}</span>
              <div className="skills-feature-icon"><Image src={card.icon} alt="" width={56} height={56} unoptimized /></div>
              <h2>{card.title}</h2>
              <p>{card.description}</p>
              <ul>{card.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
              <Link className="skills-feature-link" href="/#work" aria-label={`View projects related to ${card.title}`}><span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </section>

        <section className="skills-toolkit" aria-labelledby="skills-toolkit-title">
          <div className="skills-toolkit-intro">
            <p className="skills-reference-kicker"><span aria-hidden="true">/</span> Tools &amp; technologies</p>
            <h2 id="skills-toolkit-title">The tools<br />I work with</h2>
            <p>From development to prototypes, these are the languages and tools used across my projects.</p>
          </div>
          <div className="skills-toolkit-list" aria-label="Technologies">
            {technologyList.map((technology, index) => <span className="skills-tool-chip" key={technology} style={{ "--card-index": index } as React.CSSProperties}><i aria-hidden="true">{technology.slice(0, 1)}</i>{technology}</span>)}
          </div>
          <aside className="skills-toolkit-quote">
            <p>“{portfolio.approach}”</p>
            <span>— Draco</span>
          </aside>
        </section>
        <Link className="skills-build-link" href="/contact-directly">Let’s build something <span aria-hidden="true">↗</span></Link>
      </main>
    </EditorialPage>
  );
}
