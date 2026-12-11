import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowDown, FiArrowRight, FiDownload, FiMail } from "react-icons/fi";
import { currentProject, profile } from "../data";

const socials = [
  { icon: <FaGithub size={18} />, href: profile.github, label: "GitHub" },
  { icon: <FaLinkedin size={18} />, href: profile.linkedin, label: "LinkedIn" },
  { icon: <FiMail size={18} />, href: `mailto:${profile.email}`, label: "Email" },
];

const facts = [
  ["Experience", "2+ years"],
  ["Currently", "Teksyo"],
  ["Focus", "LLMs & Vision"],
  ["Based in", profile.location],
];

/* A week of illustrative routine scores for the StayWell preview card. */
const week = [
  { d: "M", v: 82 },
  { d: "T", v: 88 },
  { d: "W", v: 79 },
  { d: "T", v: 91 },
  { d: "F", v: 54, watch: true },
  { d: "S", v: 84 },
  { d: "S", v: 89, today: true },
];

const signals = [
  { label: "Morning routine on time", tone: "ok" },
  { label: "Night bathroom visits trending up", tone: "watch" },
  { label: "Front door sensor battery low", tone: "muted" },
] as const;

function NowBuildingCard() {
  return (
    <a
      href="#staywell"
      aria-label={`${currentProject.title}: ${currentProject.status}. See project details.`}
      className="group relative block"
    >
      {/* Soft halo behind the card */}
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-accent opacity-[0.07] blur-2xl transition-opacity duration-500 group-hover:opacity-[0.12]"
      />

      <div className="float-slow relative overflow-hidden rounded-3xl border border-line bg-surface/85 p-5 shadow-soft backdrop-blur-md transition-colors duration-500 group-hover:border-accent/40 sm:p-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-subtle">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-warn opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-warn" />
            </span>
            Now building
          </p>
          <span className="rounded-full border border-warn/40 bg-warn-soft px-2.5 py-0.5 font-mono text-[11px] text-warn">
            {currentProject.status}
          </span>
        </div>

        <h2 className="mt-4 font-serif text-[1.9rem] leading-none tracking-[-0.02em]">
          {currentProject.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Early warnings for families of elderly parents who live alone.
        </p>

        {/* Mock "Today" screen */}
        <div className="mt-5 rounded-2xl border border-line bg-bg/70 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-subtle">Today</p>
              <p className="mt-0.5 text-sm font-medium">Ammi had a usual day</p>
            </div>
            <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
              All normal
            </span>
          </div>

          {/* Routine score bars */}
          <div className="mt-4 flex h-20 items-end gap-1.5" aria-hidden>
            {week.map((b, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                <div
                  className={`bar-grow w-full rounded-md ${
                    "watch" in b && b.watch
                      ? "bg-warn"
                      : "today" in b && b.today
                        ? "bg-accent"
                        : "bg-accent/25"
                  }`}
                  style={{ height: `${b.v}%`, animationDelay: `${500 + i * 70}ms` }}
                />
                <span
                  className={`font-mono text-[10px] ${"today" in b && b.today ? "text-fg" : "text-subtle"}`}
                >
                  {b.d}
                </span>
              </div>
            ))}
          </div>

          <ul className="mt-4 space-y-2 border-t border-line pt-3">
            {signals.map((s) => (
              <li key={s.label} className="flex items-center gap-2.5 text-xs text-muted">
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    s.tone === "ok" ? "bg-accent" : s.tone === "watch" ? "bg-warn" : "bg-subtle"
                  }`}
                />
                {s.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="truncate font-mono text-[11px] text-subtle">
            {currentProject.stack.slice(0, 4).join(" · ")}
          </p>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
            <FiArrowRight size={14} className="transition-transform duration-300 group-hover:-rotate-45" />
          </span>
        </div>
      </div>

      {/* Floating chip */}
      <div className="float-slower absolute -left-4 top-24 hidden rounded-2xl border border-line bg-surface px-3.5 py-2.5 shadow-soft sm:block lg:-left-10">
        <p className="font-mono text-[10px] uppercase tracking-widest text-subtle">Privacy</p>
        <p className="mt-0.5 text-xs font-medium">No cameras · No recordings</p>
      </div>
    </a>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* Backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0" />
        <div className="hero-glow absolute -left-24 top-10 h-[420px] w-[420px] rounded-full sm:left-[5%] sm:h-[520px] sm:w-[520px]" />
        <div className="hero-glow hero-glow--alt absolute -right-32 top-48 hidden h-[460px] w-[460px] rounded-full lg:block" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:grid-cols-[1.35fr_1fr] lg:gap-12 lg:pt-40">
        {/* Left: intro */}
        <div>
          <p className="rise mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 font-mono text-xs text-muted backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Open to new roles and projects
          </p>

          <p
            className="rise font-mono text-sm text-subtle"
            style={{ animationDelay: "60ms" }}
          >
            {profile.name} <span className="text-line">/</span> {profile.role}
          </p>

          <h1
            className="rise mt-4 text-balance font-serif text-[2.4rem] font-normal leading-[1.06] tracking-[-0.025em] sm:text-[3.4rem] lg:text-[3.6rem] xl:text-[4rem]"
            style={{ animationDelay: "120ms" }}
          >
            I build <em className="draw-underline text-accent">LLM applications</em> and deep
            learning models that ship.
          </h1>

          <p
            className="rise mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ animationDelay: "200ms" }}
          >
            Production RAG systems, agentic AI workflows and tool-calling integrations with the
            OpenAI API, LangChain and MCP, plus PyTorch and Keras vision models deployed behind
            FastAPI and Node.js services.
          </p>

          <div
            className="rise mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            style={{ animationDelay: "280ms" }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
            >
              View projects
              <FiArrowDown size={14} className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href={profile.resume}
              download
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface/60 px-6 py-3 text-sm font-medium backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-fg"
            >
              Download resume
              <FiDownload size={14} className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <div className="flex items-center justify-center gap-1 sm:ml-1">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-subtle transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface hover:text-fg"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <dl
            className="rise mt-14 grid max-w-xl grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-4"
            style={{ animationDelay: "360ms" }}
          >
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-xs text-subtle">{k}</dt>
                <dd className="mt-1.5 text-sm font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: what I'm building now */}
        <div className="rise mx-auto w-full max-w-md lg:max-w-none" style={{ animationDelay: "320ms" }}>
          <NowBuildingCard />
        </div>
      </div>
    </section>
  );
}
