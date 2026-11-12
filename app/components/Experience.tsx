import Section, { SectionTitle } from "./Section";
import { experience } from "../data";

export default function Experience() {
  return (
    <Section id="experience" index="02" label="Experience">
      <SectionTitle>Where I&apos;ve worked</SectionTitle>

      <ol className="space-y-14">
        {experience.map((job) => (
          <li key={job.company} className="grid gap-3 sm:grid-cols-[170px_1fr] sm:gap-8">
            <p className="font-mono text-xs leading-6 text-subtle">{job.period}</p>
            <div>
              <h3 className="text-lg font-medium">
                {job.role} <span className="text-muted">· {job.company}</span>
              </h3>
              <ul className="mt-4 space-y-3">
                {job.points.map((p) => (
                  <li key={p} className="relative pl-5 text-[15px] leading-relaxed text-muted">
                    <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-subtle" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
