import Section, { SectionTitle } from "./Section";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <Section id="education" index="05" label="Education">
      <SectionTitle>Education & languages</SectionTitle>

      <div className="grid gap-10 sm:grid-cols-2">
        <Reveal>
          <div className="rounded-2xl border border-line bg-surface p-6">
            <p className="font-mono text-xs text-subtle">Sep 2023 — Oct 2026</p>
            <h3 className="mt-3 text-lg font-medium">Diploma in Software Engineering</h3>
            <p className="mt-1 text-muted">Aptech Computer Education</p>
          </div>
        </Reveal>
        <Reveal delay={90}>
          <dl>
            {[
              ["English", "Professional working proficiency"],
              ["Urdu", "Native"],
            ].map(([lang, level]) => (
              <div
                key={lang}
                className="flex items-baseline justify-between gap-4 border-b border-line py-4 first:pt-0 sm:first:pt-2"
              >
                <dt className="font-medium">{lang}</dt>
                <dd className="text-right text-sm text-muted">{level}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
