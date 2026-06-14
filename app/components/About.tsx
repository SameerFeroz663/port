"use client";
import { useEffect, useRef } from "react";

function useScrollReveal() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll<HTMLElement>(".reveal,.reveal-left,.reveal-right")
            .forEach((node, i) => setTimeout(() => node.classList.add("in-view"), i * 70));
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

const expertise = [
  { title: "Frontend",       desc: "React, Next.js, Tailwind — responsive, accessible interfaces that feel fast on every device." },
  { title: "Backend & APIs", desc: "Node.js, REST APIs, MLS feeds, HubSpot, Twilio, BoldSign — complex workflows made reliable." },
  { title: "AI Integration", desc: "RAG pipelines, LLM APIs, TTS systems — real AI capabilities shipped into production products." },
  { title: "Data & Auth",    desc: "PostgreSQL, Prisma, secure auth flows, and scalable CMS setups for demanding applications." },
];

const strengths = ["Full-Stack Dev", "AI / RAG", "API Integration", "Real-time Systems", "SaaS Platforms", "Responsive UI"];

const quickStats = [
  { value: "3+", label: "Years" },
  { value: "6+", label: "Projects" },
  { value: "10+", label: "Integrations" },
];

export default function About() {
  const sectionRef = useScrollReveal();

  return (
    <section
      id="about"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="py-28 px-6 overflow-hidden"
      style={{ background: "#ffffff" }}
    >
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="reveal mb-14">
          <p className="text-[11px] tracking-[0.32em] uppercase font-medium mb-3" style={{ color: "#7c3aed" }}>
            Who I Am
          </p>
          <div className="flex items-end gap-6 flex-wrap">
            <h2 className="font-bold leading-tight"
              style={{ fontSize: "clamp(2rem,4vw,3rem)", fontFamily: "var(--font-heading)", color: "#1a1a2e" }}>
              About Me
            </h2>
            <div className="h-px flex-1 min-w-16 hidden sm:block" style={{ background: "#e5e7eb", marginBottom: "8px" }} />
          </div>
        </div>

        {/* Horizontal stats strip */}
        <div className="reveal mb-12 grid grid-cols-3 border" style={{ borderColor: "#f3f4f6" }}>
          {quickStats.map((s, i) => (
            <div key={s.label}
              className="py-6 text-center"
              style={{ borderRight: i < 2 ? "1px solid #f3f4f6" : "none" }}>
              <p className="font-bold mb-1" style={{ fontSize: "2rem", fontFamily: "var(--font-heading)", color: "#1a1a2e" }}>
                {s.value}
              </p>
              <p className="text-xs tracking-widest uppercase" style={{ color: "#9ca3af" }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Bio + expertise */}
        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* Left: bio */}
          <div className="reveal-left flex flex-col gap-7">
            <p className="text-base leading-[1.9]" style={{ color: "#4b5563" }}>
              I&apos;m a full-stack developer who ships production-ready web applications across
              real industries — AI simulation platforms, real estate systems, health tech, and
              benefits assistants. I care about both the technical craft and the end-user
              experience.
            </p>
            <p className="text-base leading-[1.9]" style={{ color: "#4b5563" }}>
              I thrive at the intersection of complex integrations and clean interfaces — turning
              messy third-party APIs and AI systems into polished, reliable products that people
              actually use.
            </p>

            {/* Available badge */}
            <div className="flex items-center gap-2 mt-2">
              <span className="w-2 h-2 rounded-full shrink-0"
                style={{ background: "#34d399", boxShadow: "0 0 6px #34d399" }} />
              <span className="text-sm" style={{ color: "#34d399" }}>Open to new opportunities</span>
            </div>
          </div>

          {/* Right: expertise cards */}
          <div className="reveal-right grid grid-cols-1 sm:grid-cols-2 gap-3">
            {expertise.map((item) => (
              <div key={item.title} className="p-5" style={{ background: "#f9fafb", border: "1px solid #f3f4f6" }}>
                <div className="w-1 h-5 mb-3 rounded-full" style={{ background: "#7c3aed" }} />
                <h4 className="text-sm font-semibold mb-2"
                  style={{ fontFamily: "var(--font-heading)", color: "#1a1a2e" }}>
                  {item.title}
                </h4>
                <p className="text-xs leading-relaxed" style={{ color: "#6b7280" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Strengths */}
        <div className="reveal mt-12 pt-10" style={{ borderTop: "1px solid #f3f4f6" }}>
          <p className="text-[10px] font-semibold tracking-[0.28em] uppercase mb-4" style={{ color: "#9ca3af" }}>
            Core Strengths
          </p>
          <div className="flex flex-wrap gap-2">
            {strengths.map((s) => (
              <span key={s} className="text-xs px-4 py-2 transition-all duration-200 cursor-default"
                style={{ border: "1px solid #e5e7eb", color: "#4b5563" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#7c3aed"; e.currentTarget.style.color = "#7c3aed"; e.currentTarget.style.background = "#faf5ff"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.color = "#4b5563"; e.currentTarget.style.background = "transparent"; }}>
                {s}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
