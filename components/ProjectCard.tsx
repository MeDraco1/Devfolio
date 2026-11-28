import type { Project } from "@/data/portfolio";

type ProjectCardProps = {
  project: Project;
  built: boolean;
  active: boolean;
};

export default function ProjectCard({ project, built, active }: ProjectCardProps) {
  const id = `project-${project.number}`;

  return (
    <article
      id={id}
      className="project-card build-layer"
      data-build-target=""
      data-built={built}
      data-active={active}
    >
      <div className={`project-art art-${project.visual} reveal-on-scroll`} aria-hidden="true">
        <ProjectArtwork visual={project.visual} />
        <span className="art-number">{project.number}</span>
      </div>
      <div className="project-info reveal-on-scroll">
        <p className="project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="tag-list" aria-label="Project technologies">
          {project.technologies.length > 0 ? (
            project.technologies.map((technology) => <li key={technology}>{technology}</li>)
          ) : (
            <li className="tag-muted">Technologies not listed</li>
          )}
        </ul>
      </div>
    </article>
  );
}

function ProjectArtwork({ visual }: { visual: Project["visual"] }) {
  if (visual === "type") {
    return (
      <svg viewBox="0 0 420 210" className="art-svg">
        <rect className="art-frame" x="65" y="25" width="290" height="160" rx="5" />
        <text className="art-big-type" x="93" y="125">Ag</text>
        <path className="art-line" d="M95 147h218M95 157h150" />
        <path className="art-dash" d="M99 48h222" />
        <circle className="art-orb" cx="322" cy="48" r="6" />
      </svg>
    );
  }

  if (visual === "vision") {
    return (
      <svg viewBox="0 0 420 210" className="art-svg">
        <path className="art-frame" d="M91 36h238v138H91z" />
        <circle className="art-orb" cx="211" cy="104" r="31" />
        <circle className="art-guide" cx="211" cy="104" r="54" />
        <path className="art-box" d="M147 46h45v33h-45zM248 122h48v34h-48z" />
        <path className="art-crosshair" d="M211 32v18m0 108v18m-91-72h18m145 0h18" />
        <circle className="art-center" cx="211" cy="104" r="5" />
      </svg>
    );
  }

  if (visual === "music") {
    return (
      <svg viewBox="0 0 420 210" className="art-svg">
        <rect className="art-frame" x="42" y="30" width="336" height="150" rx="6" />
        <path className="art-guide" d="M60 67h300M60 111h300M60 155h300" />
        <path className="art-dash" d="M60 48h76m18 0h72m18 0h46" />
        <path className="art-wave" d="M76 56v22m9-17v12m9-20v28m9-17v10m9-24v37m9-25v13m9-18v22m9-15v9m9-26v41m9-29v17m9-22v25m9-16v8m9-20v31m9-23v15m9-18v21m9-14v7" />
        <path className="art-wave-secondary" d="M76 101v20m9-14v8m9-24v33m9-18v12m9-26v39m9-26v14m9-21v29m9-18v10m9-27v42m9-31v20m9-25v30m9-19v9m9-23v36m9-26v17m9-22v26m9-16v9m9-30v46m9-34v21m9-24v28m9-17v10" />
        <path className="art-line" d="M60 90h190m16 0h94" />
        <circle className="art-orb" cx="330" cy="90" r="5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 210" className="art-svg">
      <path className="art-guide" d="M42 171h336M42 43v128" />
      <path className="art-dash" d="M55 141h72m28-27h62m20-25h52m21 52h72" />
      <path className="art-platform" d="M46 143h94m13-28h82m24-27h62m16 55h65" />
      <rect className="art-player" x="181" y="83" width="28" height="32" rx="2" />
      <circle className="art-orb" cx="319" cy="60" r="16" />
      <path className="art-line" d="m187 78 8-13 8 13" />
    </svg>
  );
}
