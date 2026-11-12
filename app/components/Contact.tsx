import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import Section from "./Section";
import Reveal from "./Reveal";
import { profile } from "../data";

const channels = [
  { label: "Phone", value: profile.phone, href: profile.phoneHref },
  { label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin },
  { label: "GitHub", value: profile.githubLabel, href: profile.github },
];

export default function Contact() {
  return (
    <Section id="contact" index="06" label="Contact">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-3xl border border-line bg-surface p-7 sm:p-12">
          <div
            aria-hidden
            className="hero-glow pointer-events-none absolute -right-32 -top-32 -z-10 h-80 w-80 rounded-full"
          />

          <h2 className="max-w-3xl text-balance font-serif text-[1.9rem] leading-[1.15] tracking-[-0.015em] sm:text-[2.6rem]">
            Have a problem that needs a model, an agent, or both?{" "}
            <em className="text-muted">Let&apos;s talk.</em>
          </h2>

          <a
            href={`mailto:${profile.email}`}
            className="group mt-9 inline-flex max-w-full items-center gap-2 break-all border-b border-fg pb-1 text-lg font-medium transition-colors duration-300 hover:border-accent hover:text-accent sm:text-2xl"
          >
            {profile.email}
            <FiArrowUpRight className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <div className="mt-8">
            <a
              href={profile.resume}
              download
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
            >
              Download resume (PDF)
              <FiDownload size={14} className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>

          <ul className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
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
        </div>
      </Reveal>
    </Section>
  );
}
