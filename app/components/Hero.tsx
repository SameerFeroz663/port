import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowDown, FiDownload, FiMail } from "react-icons/fi";
import { profile } from "../data";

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

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* Backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0" />
        <div className="hero-glow absolute -left-24 top-10 h-[420px] w-[420px] rounded-full sm:left-[10%] sm:h-[520px] sm:w-[520px]" />
      </div>

      <div className="mx-auto max-w-5xl px-5 pb-20 pt-32 sm:px-6 sm:pb-28 sm:pt-44">
        <p className="rise mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 font-mono text-xs text-muted backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Open to new roles and projects
        </p>

        <h1
          className="rise max-w-4xl text-balance font-serif text-[2.3rem] font-normal leading-[1.1] tracking-[-0.02em] sm:text-[3.3rem] lg:text-[3.9rem]"
          style={{ animationDelay: "90ms" }}
        >
          Machine learning engineer building{" "}
          <em className="draw-underline text-accent">LLM applications</em> and deep learning models.
        </h1>

        <p
          className="rise mt-7 max-w-2xl text-base leading-relaxed text-muted sm:mt-8 sm:text-lg"
          style={{ animationDelay: "180ms" }}
        >
          I&apos;m Sameer. I ship production RAG systems, agentic AI workflows and tool-calling
          integrations with the OpenAI API, LangChain and MCP, and I train PyTorch and Keras models
          for computer vision, then deploy them behind FastAPI and Node.js services.
        </p>

        <div
          className="rise mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          style={{ animationDelay: "270ms" }}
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
          className="rise mt-16 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:mt-20 sm:grid-cols-4"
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
    </section>
  );
}
