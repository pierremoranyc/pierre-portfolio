import { useEffect, useState } from "react";
import { ButtonLink } from "./components/Buttons";
import { ExperienceCard } from "./components/ExperienceCard";
import { LogoTile } from "./components/LogoTile";
import { MetricCounter } from "./components/MetricCounter";
import { ProjectCard } from "./components/ProjectCard";
import { SectionHeader } from "./components/SectionHeader";
import { SkillGroupCard } from "./components/SkillGroupCard";
import type { Certification } from "./data/portfolio";
import {
  certifications,
  experiences,
  heroMetrics,
  profile,
  projects,
  skillGroups,
} from "./data/portfolio";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="none">
      <path
        d="M3.5 8h8.25m0 0L8.5 4.75M11.75 8 8.5 11.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2.18c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.04 1.76 2.72 1.25 3.38.96.11-.75.41-1.25.74-1.54-2.55-.29-5.24-1.27-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .98-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.67.42.36.79 1.06.79 2.15v3.18c0 .31.2.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V8.98h3.41v1.57h.05a3.74 3.74 0 0 1 3.36-1.85c3.6 0 4.26 2.37 4.26 5.45v6.3h.03ZM5.32 7.41a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14Zm1.78 13.04H3.53V8.98H7.1v11.47ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
    </svg>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink-950/75 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3 text-sm font-semibold text-white">
          <span className="grid h-8 w-8 place-items-center rounded-md border border-electric-300/30 bg-electric-400/10 text-electric-200">
            PM
          </span>
          <span>Pierre Mora</span>
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
        <ButtonLink href={profile.resume} download variant="secondary" className="hidden md:inline-flex">
          Resume
        </ButtonLink>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="absolute inset-0 -z-10 bg-ink-950" />
      <div className="absolute inset-0 -z-10 bg-grid-lines bg-[size:48px_48px] opacity-70" />
      <div className="hero-glow absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(circle_at_55%_20%,rgba(0,169,255,0.17),transparent_36%),radial-gradient(circle_at_20%_0%,rgba(79,227,193,0.1),transparent_31%)]" />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:pb-24">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-electric-300/25 bg-electric-400/10 px-3 py-1 text-xs font-medium text-electric-200">
            <span className="h-1.5 w-1.5 rounded-full bg-signal-mint" />
            New York-based data professional
          </div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-electric-300">
            {profile.name}
          </p>
          <h1 className="font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            AI/ML-focused analytics for decisions that need signal, not noise.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Pierre Mora builds analytics, machine learning, and data workflows that
            make complex operational data easier to evaluate, monitor, and act on.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#projects" variant="primary">
              View Projects <ArrowIcon />
            </ButtonLink>
            <ButtonLink href={profile.resume} download variant="secondary">
              Download Resume
            </ButtonLink>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ButtonLink href={profile.github} target="_blank" rel="noreferrer" variant="ghost">
              <GithubIcon /> GitHub
            </ButtonLink>
            <ButtonLink href={profile.linkedin} target="_blank" rel="noreferrer" variant="ghost">
              <LinkedInIcon /> LinkedIn
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[18.5rem] sm:max-w-[20rem] lg:max-w-[22rem]">
          <div className="hero-orbit absolute inset-4 rounded-full border border-electric-300/20" />
          <div className="hero-orbit hero-orbit-delayed absolute -inset-4 rounded-full border border-white/10" />
          <span className="hero-particle left-[18%] top-[22%]" />
          <span className="hero-particle hero-particle-delayed right-[12%] top-[34%]" />
          <span className="hero-particle hero-particle-slow bottom-[18%] left-[24%]" />
          <div className="relative aspect-square rounded-full border border-electric-300/30 bg-[linear-gradient(145deg,rgba(0,169,255,0.25),rgba(4,8,15,0.78)_45%,rgba(79,227,193,0.18))] p-3 shadow-blue-soft">
            <div className="relative h-full overflow-hidden rounded-full border border-white/10 bg-ink-950/70">
              <img
                src={profile.portrait}
                alt="Portrait of Pierre Mora"
                width="532"
                height="552"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="portrait-image h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,transparent_0,rgba(4,8,15,0.02)_48%,rgba(4,8,15,0.42)_100%)]" />
            </div>
          </div>
          <div className="relative z-10 mx-auto mt-5 rounded-lg border border-white/10 bg-ink-950/80 p-4 text-center shadow-card-hover backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric-200">
              ML | AI | Data Engineering
            </p>
            <p className="mt-2 text-xs text-slate-300 sm:text-sm">
              Applied analytics for operational decisions
            </p>
          </div>
          <div className="relative z-10 mx-auto mt-3 rounded-lg border border-white/10 bg-ink-900/90 p-4 shadow-card-hover backdrop-blur">
            <div className="grid grid-cols-3 gap-3 text-center">
              {heroMetrics.map((metric) => (
                <MetricCounter key={metric.label} metric={metric} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Applied ML and analytics work with business context."
          description="Three projects that show Pierre's range across risk detection, engineering analytics, and customer behavior analysis."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="border-y border-white/10 bg-ink-900/50 px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Experience"
          title="Technical analytics work tied to operational decisions."
          description="Production-facing analysis across airline revenue operations and Snowflake-centered data engineering workflows."
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.company} experience={experience} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Skills / Tech Stack"
          title="A practical technical stack for modeling, pipelines, and reporting."
          description="Grouped by where the tools create leverage: model development, analytical engineering, cloud workflows, and business-facing communication."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-7">
          {skillGroups.map((group) => (
            <SkillGroupCard key={group.label} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="px-5 py-16 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-lg border border-white/10 bg-white/[0.045] p-6 sm:p-8 lg:grid-cols-[0.82fr_1.18fr] lg:p-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-electric-300">
            About Me
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Technical range with a decision-first lens.
          </h2>
        </div>
        <div className="space-y-5 text-base leading-8 text-slate-300">
          <p>
            Pierre Mora is a New York-based computer science student and data
            professional focused on analytics, machine learning, and technical
            problem solving. His work spans operational analytics, applied ML,
            and the data workflows needed to make analysis repeatable.
          </p>
          <p>
            He is strongest where modeling meets business judgment: fraud-style
            risk detection, predictive maintenance, customer behavior analysis,
            and dashboards that help stakeholders compare tradeoffs clearly.
          </p>
        </div>
      </div>
    </section>
  );
}

type CertificationsSectionProps = {
  onViewCertificate: (certification: Certification) => void;
};

function CertificationsSection({ onViewCertificate }: CertificationsSectionProps) {
  return (
    <section className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Certifications"
          title="Current credential work in ML, data pipelines, and statistics."
          description="A compact credential area that can expand as Pierre adds more verified coursework and certificates."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {certifications.map((certification) => (
            <article
              key={certification.title}
              className="flex h-full flex-col rounded-lg border border-white/10 bg-ink-850/80 p-5 transition duration-300 hover:border-electric-300/30"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <LogoTile
                    fallback={certification.issuerMark}
                    logo={certification.markLogo}
                    size="sm"
                  />
                  <span className="rounded-full border border-signal-gold/25 bg-signal-gold/10 px-3 py-1 text-xs font-semibold text-signal-gold">
                    Coursera
                  </span>
                </div>
                <span className="text-xs font-medium text-slate-500">{certification.date}</span>
              </div>
              <h3 className="text-lg font-semibold text-white">{certification.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{certification.issuer}</p>
              <button
                type="button"
                onClick={() => onViewCertificate(certification)}
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md border border-white/10 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white transition hover:border-electric-300/60 hover:bg-electric-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-300"
              >
                View Certificate
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type CertificateModalProps = {
  certification: Certification | null;
  onClose: () => void;
};

function CertificateModal({ certification, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certification) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [certification, onClose]);

  if (!certification) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[70] bg-ink-950/85 px-4 py-6 backdrop-blur"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-title"
      onMouseDown={onClose}
    >
      <div
        className="mx-auto flex h-full max-w-5xl flex-col overflow-hidden rounded-lg border border-electric-300/20 bg-ink-900 shadow-card-hover"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex flex-col gap-4 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <LogoTile fallback={certification.issuerMark} logo={certification.markLogo} size="sm" />
            <div>
              <h3 id="certificate-title" className="text-base font-semibold text-white">
                {certification.title}
              </h3>
              <p className="mt-1 text-xs text-slate-400">{certification.issuer}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={certification.credentialUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center justify-center rounded-md border border-white/10 bg-white/[0.05] px-4 text-sm font-semibold text-slate-200 transition hover:border-electric-300/50 hover:text-white"
            >
              Open PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-10 items-center justify-center rounded-md border border-white/10 bg-white/[0.05] px-4 text-sm font-semibold text-slate-200 transition hover:border-electric-300/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-300"
            >
              Close
            </button>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-auto bg-[#f6f8fb] p-4 sm:p-6">
          <img
            src={certification.previewUrl}
            alt={`${certification.title} certificate preview`}
            className="mx-auto max-h-full w-auto max-w-full rounded-sm shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="px-5 pb-12 pt-16 sm:px-8">
      <div className="mx-auto max-w-7xl rounded-lg border border-electric-300/20 bg-[linear-gradient(135deg,rgba(0,169,255,0.16),rgba(255,255,255,0.045)_44%,rgba(79,227,193,0.09))] p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-electric-200">
              Contact
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Looking for data roles where analysis ships into decisions.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Reach out for analytics, applied data science, machine learning, or
              data workflow opportunities. Pierre is especially interested in
              risk, fraud, marketplace, and operations-heavy teams.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
            <ButtonLink href={`mailto:${profile.email}`} variant="primary">
              Email Pierre <ArrowIcon />
            </ButtonLink>
            <ButtonLink href={profile.github} target="_blank" rel="noreferrer" variant="secondary">
              <GithubIcon /> GitHub
            </ButtonLink>
            <ButtonLink href={profile.linkedin} target="_blank" rel="noreferrer" variant="secondary">
              <LinkedInIcon /> LinkedIn
            </ButtonLink>
            <ButtonLink href={profile.resume} download variant="secondary">
              Download Resume
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500 sm:px-8">
      <p>Copyright {new Date().getFullYear()} Pierre Mora. Built for analytics, ML, and data-focused roles.</p>
    </footer>
  );
}

export default function App() {
  const [selectedCertificate, setSelectedCertificate] = useState<Certification | null>(null);

  return (
    <div className="min-h-screen bg-ink-950 text-slate-100">
      <Header />
      <main>
        <Hero />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <AboutSection />
        <CertificationsSection onViewCertificate={setSelectedCertificate} />
        <ContactSection />
      </main>
      <Footer />
      <CertificateModal
        certification={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </div>
  );
}
