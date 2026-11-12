import Section, { SectionTitle } from "./Section";
import Reveal from "./Reveal";
import { experience } from "../data";

export default function Experience() {
  return (
    <Section id="experience" index="02" label="Experience">
      <SectionTitle>Where I&apos;ve worked</SectionTitle>

      <ol className="relative ml-1 border-l border-line">
        {experience.map((job, i) => (
          <li key={job.company} className="relative pb-14 pl-7 last:pb-0 sm:pl-10">
            {/* Timeline dot */}
            <span className="absolute -left-[5px] top-1.5 flex h-[9px] w-[9px]">
              {i === 0 && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40 motion-reduce:hidden" />
              )}
              <span
                className={`relative inline-flex h-[9px] w-[9px] rounded-full border-2 ${
                  i === 0 ? "border-accent bg-accent" : "border-subtle bg-bg"
                }`}
              />
            </span>

            <Reveal delay={i * 80}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-lg font-medium">
                  {job.role} <span className="text-muted">· {job.company}</span>
                </h3>
                <p className="shrink-0 font-mono text-xs text-subtle">{job.period}</p>
              </div>
              <ul className="mt-5 space-y-3">
                {job.points.map((p) => (
                  <li key={p} className="relative pl-5 text-[15px] leading-relaxed text-muted">
                    <span className="absolute left-0 top-[0.72em] h-px w-2.5 bg-subtle" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
