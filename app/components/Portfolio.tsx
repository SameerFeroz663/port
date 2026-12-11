import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import Section, { SectionTitle } from "./Section";
import Reveal from "./Reveal";
import { clientProjects, currentProject, mlProjects, profile } from "../data";

export default function Portfolio() {
  return (
    <Section id="projects" index="04" label="Projects">
      <SectionTitle>Selected work</SectionTitle>

      {/* In progress */}
      <Reveal>
        <h3 className="mb-6 font-mono text-xs uppercase tracking-widest text-subtle">
          In progress
        </h3>
      </Reveal>
      <Reveal className="mb-20">
        <article
          id="staywell"
          className="relative scroll-mt-24 overflow-hidden rounded-2xl border border-warn/30 bg-surface p-6 shadow-soft sm:p-8"
        >
          <span
            aria-hidden
            className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-warn opacity-[0.08] blur-3xl"
          />
          <div className="relative flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h4 className="font-serif text-[1.75rem] leading-snug tracking-[-0.01em] sm:text-[2rem]">
                  {currentProject.title}
                </h4>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-warn/40 bg-warn-soft px-2.5 py-0.5 font-mono text-[11px] text-warn">
                  <span className="h-1.5 w-1.5 rounded-full bg-warn" />
                  {currentProject.status}
                </span>
              </div>
              <p className="mt-1 text-sm text-subtle">{currentProject.category}</p>
            </div>
            <p className="shrink-0 font-mono text-xs text-subtle sm:max-w-[16rem] sm:pt-3 sm:text-right">
              {currentProject.stack.join(" · ")}
            </p>
          </div>

          <p className="relative mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            {currentProject.summary}
          </p>

          <ul className="relative mt-5 flex flex-wrap gap-2">
            {currentProject.highlights.map((h) => (
              <li key={h} className="rounded-full bg-accent-soft px-3 py-1 text-xs">
                {h}
              </li>
            ))}
          </ul>
        </article>
      </Reveal>

      {/* Machine learning */}
      <Reveal className="mb-6 flex items-baseline justify-between gap-4">
        <h3 className="font-mono text-xs uppercase tracking-widest text-subtle">
          Machine learning
        </h3>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-fg"
        >
          All on GitHub
          <FiArrowUpRight
            size={14}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </Reveal>

      <div className="grid gap-4">
        {mlProjects.map((p, i) => (
          <Reveal key={p.title}>
            <article className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-8">
              {/* Accent line that sweeps in on hover */}
              <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />

              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <h4 className="font-serif text-[1.5rem] leading-snug tracking-[-0.01em] sm:text-[1.75rem]">
                  <span className="mr-3 align-middle font-mono text-sm text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {p.title}
                </h4>
                <p className="shrink-0 font-mono text-xs text-subtle sm:pt-2.5">
                  {p.stack.join(" · ")}
                </p>
              </div>

              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{p.summary}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {p.highlights.map((h) => (
                  <li key={h} className="rounded-full bg-accent-soft px-3 py-1 text-xs">
                    {h}
                  </li>
                ))}
              </ul>

              {"repo" in p && p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/repo mt-6 inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
                >
                  <FaGithub size={15} />
                  View source
                  <FiArrowUpRight
                    size={14}
                    className="transition-transform group-hover/repo:-translate-y-0.5 group-hover/repo:translate-x-0.5"
                  />
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>

      {/* Client work */}
      <Reveal>
        <h3 className="mb-3 mt-20 font-mono text-xs uppercase tracking-widest text-subtle">
          Production client work
        </h3>
      </Reveal>
      <ul className="border-t border-line">
        {clientProjects.map((p, i) => (
          <li key={p.title} className="border-b border-line">
            <Reveal delay={(i % 3) * 60}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group -mx-3 grid gap-2 rounded-xl px-3 py-6 transition-colors duration-300 hover:bg-surface sm:-mx-4 sm:grid-cols-[1fr_auto] sm:gap-8 sm:px-4 sm:py-7"
              >
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h4 className="text-lg font-medium transition-colors duration-300 group-hover:text-accent">
                      {p.title}
                      <FiArrowUpRight size={15} className="ml-1 inline align-baseline sm:hidden" />
                    </h4>
                    <span className="text-sm text-subtle">{p.category}</span>
                  </div>
                  <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
                    {p.description}
                  </p>
                  <p className="mt-3 font-mono text-xs text-subtle">{p.tags.join(" · ")}</p>
                </div>
                <span className="hidden h-10 w-10 items-center justify-center self-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-bg sm:flex">
                  <FiArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:rotate-45"
                  />
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
