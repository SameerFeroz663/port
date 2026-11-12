import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowDown, FiDownload, FiMail } from "react-icons/fi";
import { profile } from "../data";

const socials = [
  { icon: <FaGithub size={18} />, href: profile.github, label: "GitHub" },
  { icon: <FaLinkedin size={18} />, href: profile.linkedin, label: "LinkedIn" },
  { icon: <FiMail size={18} />, href: `mailto:${profile.email}`, label: "Email" },
];

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pt-36 pb-24 sm:pt-44 sm:pb-32">
      <p className="rise mb-8 inline-flex items-center gap-2.5 font-mono text-xs text-muted">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        Open to new roles and projects
      </p>

      <h1
        className="rise max-w-4xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl"
        style={{ animationDelay: "80ms" }}
      >
        Machine learning engineer building{" "}
        <em className="text-accent">LLM applications</em> and deep learning models.
      </h1>

      <p
        className="rise mt-8 max-w-2xl text-lg leading-relaxed text-muted"
        style={{ animationDelay: "160ms" }}
      >
        I&apos;m Sameer. I ship production RAG systems, agentic AI workflows and tool-calling
        integrations with the OpenAI API, LangChain and MCP, and I train PyTorch models for
        computer vision, then deploy them behind FastAPI and Node.js services.
      </p>

      <div
        className="rise mt-10 flex flex-wrap items-center gap-4"
        style={{ animationDelay: "240ms" }}
      >
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-85"
        >
          View projects
          <FiArrowDown size={14} />
        </a>
        <a
          href={profile.resume}
          download
          className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-fg"
        >
          Download resume
          <FiDownload size={14} />
        </a>
        <div className="ml-1 flex items-center gap-1">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-full text-subtle transition-colors hover:text-fg"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <dl
        className="rise mt-20 grid max-w-3xl grid-cols-2 gap-y-6 border-t border-line pt-8 sm:grid-cols-4"
        style={{ animationDelay: "320ms" }}
      >
        {[
          ["Experience", "2+ years"],
          ["Currently", "Teksyo"],
          ["Focus", "LLMs & CV"],
          ["Based in", profile.location],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="font-mono text-xs text-subtle">{k}</dt>
            <dd className="mt-1.5 text-sm">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
