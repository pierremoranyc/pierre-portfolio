import type { Experience } from "../data/portfolio";
import { LogoTile } from "./LogoTile";

type ExperienceCardProps = {
  experience: Experience;
};

export function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <article className="rounded-lg border border-white/10 bg-ink-850/80 p-6 transition duration-300 hover:border-electric-300/30 hover:bg-white/[0.055]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-4">
          <LogoTile fallback={experience.mark} logo={experience.markLogo} />
          <div>
            <p className="text-sm font-medium text-electric-300">{experience.company}</p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight text-white">{experience.role}</h3>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-slate-500">
              {experience.domain}
            </p>
          </div>
        </div>
        <span className="w-fit rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-slate-300">
          {experience.period}
        </span>
      </div>

      <div className="mt-5 rounded-md border border-white/10 bg-white/[0.035] p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-electric-300">
          Overview
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-300">{experience.overview}</p>
      </div>

      <div className="mt-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-electric-300">
          Selected Methods
        </p>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
          {experience.methods.map((method) => (
            <li key={method} className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-mint" />
              <span>{method}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-electric-300">
          Measurable Impact
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {experience.impact.map((item) => (
            <div
              key={item}
              className="rounded-md border border-white/10 bg-white/[0.035] p-3 text-sm text-slate-300"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {experience.tools.map((tool) => (
          <span
            key={tool}
            className="rounded-md border border-electric-300/20 bg-electric-500/10 px-2.5 py-1 text-xs font-medium text-electric-200"
          >
            {tool}
          </span>
        ))}
      </div>
    </article>
  );
}
