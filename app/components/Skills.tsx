"use client";
import { useEffect, useRef } from "react";
import {
  FaHtml5, FaCss3Alt, FaReact, FaGitAlt, FaNodeJs, FaPython,
} from "react-icons/fa";
import {
  SiJavascript, SiFigma, SiTypescript, SiNextdotjs,
  SiTailwindcss, SiPostgresql, SiPrisma,
} from "react-icons/si";
import { MdOutlineSmartToy, MdOutlineApi } from "react-icons/md";
import { SiHubspot } from "react-icons/si";

function useScrollReveal() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll<HTMLElement>(".reveal,.reveal-left,.reveal-right")
            .forEach((node, i) => setTimeout(() => node.classList.add("in-view"), i * 40));
          io.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

type SkillItem = { icon: React.ReactNode; label: string; color: string };

const coreStack: SkillItem[] = [
  { icon: <SiNextdotjs />,   label: "Next.js",     color: "#ffffff" },
  { icon: <FaReact />,       label: "React",       color: "#61dafb" },
  { icon: <SiTypescript />,  label: "TypeScript",  color: "#3178c6" },
  { icon: <SiTailwindcss />, label: "Tailwind",    color: "#38bdf8" },
  { icon: <FaNodeJs />,      label: "Node.js",     color: "#68a063" },
  { icon: <FaGitAlt />,      label: "Git",         color: "#f05032" },
];

const langData: SkillItem[] = [
  { icon: <SiJavascript />,  label: "JavaScript",  color: "#f7df1e" },
  { icon: <FaHtml5 />,       label: "HTML5",       color: "#e34f26" },
  { icon: <FaCss3Alt />,     label: "CSS3",        color: "#1572b6" },
  { icon: <FaPython />,      label: "Python",      color: "#3776ab" },
  { icon: <SiPostgresql />,  label: "PostgreSQL",  color: "#4169e1" },
  { icon: <SiPrisma />,      label: "Prisma",      color: "#a5b4fc" },
];

const integrations: SkillItem[] = [
  { icon: <MdOutlineSmartToy />, label: "AI / RAG",    color: "#a78bfa" },
  { icon: <MdOutlineApi />,      label: "REST APIs",   color: "#38bdf8" },
  { icon: <SiHubspot />,         label: "HubSpot",     color: "#ff7a59" },
  { icon: <SiFigma />,           label: "Figma",       color: "#f24e1e" },
];

function SkillCard({ icon, label, color }: SkillItem) {
  return (
    <div
      className="group flex flex-col items-center gap-3 p-5 transition-all duration-300 cursor-default"
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.07)",
        minWidth: "90px",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(124,58,237,0.4)";
        e.currentTarget.style.background = "rgba(124,58,237,0.06)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
        e.currentTarget.style.background = "rgba(255,255,255,0.025)";
      }}
    >
      <span
        className="transition-transform duration-300 group-hover:scale-110"
        style={{ color, fontSize: 46, display: "block", lineHeight: 1 }}
      >
        {icon}
      </span>
      <span
        className="text-[11px] text-center tracking-wide transition-colors duration-300 group-hover:text-white"
        style={{ color: "#6b7280" }}
      >
        {label}
      </span>
    </div>
  );
}

function CategoryLabel({ label }: { label: string }) {
  return (
    <div className="reveal flex items-center gap-4 mb-7">
      <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
      <p className="text-[10px] tracking-[0.28em] uppercase font-semibold whitespace-nowrap" style={{ color: "#4b5563" }}>
        {label}
      </p>
      <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
    </div>
  );
}

export default function Skills() {
  const sectionRef = useScrollReveal();

  return (
    <section
      id="skills"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="py-28 px-6"
      style={{ background: "#0f0f1e" }}
    >
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="reveal mb-16 text-center">
          <p
            className="text-[11px] tracking-[0.32em] uppercase font-medium mb-3"
            style={{ color: "#7c3aed" }}
          >
            What I Use
          </p>
          <h2
            className="font-bold leading-tight"
            style={{ fontSize: "clamp(2rem,4vw,3rem)", fontFamily: "var(--font-heading)", color: "#ffffff" }}
          >
            Skills &amp; Tools
          </h2>
        </div>

        {/* Core Stack */}
        <div className="mb-12">
          <CategoryLabel label="Core Stack" />
          <div className="reveal flex flex-wrap justify-center gap-3">
            {coreStack.map((s) => <SkillCard key={s.label} {...s} />)}
          </div>
        </div>

        {/* Languages & Data */}
        <div className="mb-12">
          <CategoryLabel label="Languages &amp; Data" />
          <div className="reveal flex flex-wrap justify-center gap-3">
            {langData.map((s) => <SkillCard key={s.label} {...s} />)}
          </div>
        </div>

        {/* Integrations */}
        <div>
          <CategoryLabel label="Integrations &amp; Tools" />
          <div className="reveal flex flex-wrap justify-center gap-3">
            {integrations.map((s) => <SkillCard key={s.label} {...s} />)}
          </div>
        </div>

      </div>
    </section>
  );
}
