import { FiArrowUpRight } from "react-icons/fi";
import Section, { SectionTitle } from "./Section";
import { clientProjects, mlProjects, profile } from "../data";

export default function Portfolio() {
  return (
    <Section id="projects" index="04" label="Projects">
      <SectionTitle>Selected work</SectionTitle>

      {/* Machine learning */}
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h3 className="font-mono text-xs uppercase tracking-widest text-subtle">
          Machine learning
        </h3>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-fg"
        >
          Code on GitHub <FiArrowUpRight size={14} />
        </a>
      </div>

      <div className="grid gap-4">
        {mlProjects.map((p, i) => (
          <article
            key={p.title}
            className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-subtle sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
              <h4 className="font-serif text-2xl leading-snug tracking-tight sm:text-3xl">
                <span className="mr-3 font-mono text-sm text-accent align-middle">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {p.title}
              </h4>
              <p className="pt-2 font-mono text-xs text-subtle">{p.stack.join(" · ")}</p>
            </div>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{p.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.highlights.map((h) => (
                <li key={h} className="rounded-full bg-accent-soft px-3 py-1 text-xs">
                  {h}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Client work */}
      <h3 className="mb-2 mt-20 font-mono text-xs uppercase tracking-widest text-subtle">
        Production client work
      </h3>
      <ul className="divide-y divide-line border-y border-line">
        {clientProjects.map((p) => (
          <li key={p.title}>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-2 py-7 sm:grid-cols-[1fr_auto] sm:gap-8"
            >
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h4 className="text-lg font-medium transition-colors group-hover:text-accent">
                    {p.title}
                  </h4>
                  <span className="text-sm text-subtle">{p.category}</span>
                </div>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
                  {p.description}
                </p>
                <p className="mt-3 font-mono text-xs text-subtle">{p.tags.join(" · ")}</p>
              </div>
              <span className="hidden h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-all group-hover:border-fg group-hover:text-fg sm:flex">
                <FiArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
