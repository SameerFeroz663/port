import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import Section from "./Section";
import { profile } from "../data";

const channels = [
  { label: "Phone", value: profile.phone, href: profile.phoneHref },
  { label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin },
  { label: "GitHub", value: profile.githubLabel, href: profile.github },
];

export default function Contact() {
  return (
    <Section id="contact" index="06" label="Contact">
      <h2 className="max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-6xl">
        Have a problem that needs a model, an agent, or both?{" "}
        <em className="text-muted">Let&apos;s talk.</em>
      </h2>

      <a
        href={`mailto:${profile.email}`}
        className="group mt-10 inline-flex items-center gap-2 border-b border-fg pb-1 text-lg font-medium transition-colors hover:border-accent hover:text-accent sm:text-2xl"
      >
        {profile.email}
        <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>

      <div className="mt-8">
        <a
          href={profile.resume}
          download
          className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-85"
        >
          Download resume (PDF)
          <FiDownload size={14} />
        </a>
      </div>

      <ul className="mt-14 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
        {channels.map((c) => (
          <li key={c.label}>
            <p className="font-mono text-xs text-subtle">{c.label}</p>
            <a
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="mt-1.5 inline-block break-all text-sm text-muted transition-colors hover:text-fg"
            >
              {c.value}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
