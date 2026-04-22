import type { Project } from "../data/portfolio";
import { ButtonLink } from "./Buttons";
import { LogoTile } from "./LogoTile";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const accentClasses = [
    "from-electric-400 to-signal-mint",
    "from-signal-mint to-electric-600",
    "from-signal-gold to-electric-400",
  ];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] p-6 shadow-black/20 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-electric-300/30 hover:bg-white/[0.07] hover:shadow-card-hover">
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accentClasses[index % accentClasses.length]}`}
      />
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-electric-300/20 bg-electric-400/10 px-3 py-1 text-xs font-medium text-electric-200"
            >
              {tag}
            </span>
        ))}
        </div>
        <div className="shrink-0 text-right">
          <LogoTile fallback={project.mark} logo={project.markLogo} size="sm" />
          <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-slate-500">
            {project.source}
          </p>
        </div>
      </div>

      <h3 className="text-xl font-semibold tracking-tight text-white">{project.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-300">{project.description}</p>

      <ul className="mt-5 space-y-2 text-sm text-slate-300">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-300" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <span key={item} className="rounded-md bg-ink-800/80 px-2.5 py-1 text-xs text-slate-300">
            {item}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap gap-3 pt-7">
        <ButtonLink href={project.githubUrl} target="_blank" rel="noreferrer" variant="primary">
          GitHub
        </ButtonLink>
        {project.caseStudyLabel ? (
          <ButtonLink href="#contact" variant="secondary" aria-label={`Contact Pierre about ${project.title}`}>
            {project.caseStudyLabel}
          </ButtonLink>
        ) : null}
      </div>
    </article>
  );
}
