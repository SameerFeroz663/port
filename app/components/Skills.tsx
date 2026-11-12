import Section, { SectionTitle } from "./Section";
import Reveal from "./Reveal";
import { skills } from "../data";

export default function Skills() {
  return (
    <Section id="skills" index="03" label="Skills">
      <SectionTitle>Tools I work with</SectionTitle>

      <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {skills.map((s, i) => {
          const primary = i < 2;
          return (
            <Reveal key={s.group} delay={(i % 2) * 90}>
              <h3 className="mb-4 flex items-center gap-2 text-sm font-medium">
                {primary && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                {s.group}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className={`cursor-default rounded-full border px-3 py-1 text-[13px] transition-all duration-200 hover:-translate-y-px ${
                      primary
                        ? "border-transparent bg-accent-soft text-fg hover:border-accent"
                        : "border-line text-muted hover:border-subtle hover:text-fg"
                    }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
