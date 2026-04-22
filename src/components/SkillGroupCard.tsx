import type { SkillGroup } from "../data/portfolio";

type SkillGroupCardProps = {
  group: SkillGroup;
};

export function SkillGroupCard({ group }: SkillGroupCardProps) {
  return (
    <article className="rounded-lg border border-white/10 bg-white/[0.045] p-5 transition duration-300 hover:border-electric-300/30 hover:bg-white/[0.065]">
      <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-electric-300">
        {group.label}
      </h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-md border border-white/10 bg-ink-950/60 px-3 py-1.5 text-sm text-slate-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}
