import Section, { SectionTitle } from "./Section";
import { skills } from "../data";

export default function Skills() {
  return (
    <Section id="skills" index="03" label="Skills">
      <SectionTitle>Tools I work with</SectionTitle>

      <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {skills.map((s, i) => (
          <div key={s.group}>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-medium">
              {i < 2 && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
              {s.group}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {s.items.map((item) => (
                <li
                  key={item}
                  className={`rounded-full border px-3 py-1 text-[13px] ${
                    i < 2
                      ? "border-transparent bg-accent-soft text-fg"
                      : "border-line text-muted"
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
