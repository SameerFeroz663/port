"use client";
import { FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";

const stats = [
  { number: "6+",   label: "Live Projects" },
  { number: "3+",   label: "Years Exp."    },
  { number: "10+",  label: "Integrations"  },
  { number: "100%", label: "Client-First"  },
];

const tags = ["Next.js", "React", "TypeScript", "AI / RAG", "APIs"];

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row pt-16" style={{ minHeight: "clamp(560px, 85vh, 780px)" }}>

      {/* ── Left ── */}
      <div
        className="flex-1 flex flex-col justify-center py-16 relative overflow-hidden"
        style={{
          background: "linear-gradient(-45deg,#1a1a2e,#1e1b38,#12122a,#1a1a2e)",
          backgroundSize: "400% 400%",
          animation: "heroBgShift 10s ease infinite",
        }}
      >
        <div
          className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle,rgba(124,58,237,0.13) 0%,transparent 70%)" }}
        />

        {/* Content nudged toward center with ml-auto + right padding */}
        <div className=" items-center mx-auto relative z-10 w-full max-w-lg pr-10 md:pr-16  ">

          <p className="hero-animate text-[11px] tracking-[0.38em] uppercase font-medium mb-5"
            style={{ color: "#a78bfa", animationDelay: "0s" }}>
            Full-Stack Developer
          </p>

          <h1
            className="hero-animate font-bold leading-[1.05] mb-6"
            style={{ fontSize: "clamp(2.8rem,5vw,4.2rem)", fontFamily: "var(--font-heading)", color: "#fff", animationDelay: "0.12s" }}
          >
            Sameer<br />
            <span className="gradient-text-animated">Feroz</span>
          </h1>

          <p className="hero-animate text-sm max-w-sm mb-6 leading-relaxed"
            style={{ color: "#9ca3af", animationDelay: "0.26s" }}>
            I build production-grade web applications with AI integrations, real estate
            platforms, health tech, and SaaS tools — from concept to deployment.
          </p>

          <div className="hero-animate flex flex-wrap gap-2 mb-9" style={{ animationDelay: "0.40s" }}>
            {tags.map((tag) => (
              <span key={tag} className="text-xs px-3 py-1"
                style={{ border: "1px solid rgba(255,255,255,0.1)", color: "#6b7280" }}>
                {tag}
              </span>
            ))}
          </div>

          <div className="hero-animate flex items-center gap-5 flex-wrap" style={{ animationDelay: "0.52s" }}>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2.5 text-white text-sm px-7 py-3 font-semibold group"
              style={{ background: "#7c3aed", fontFamily: "var(--font-heading)", transition: "background 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#6d28d9")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#7c3aed")}
            >
              View My Work
              <FaArrowRight size={11} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <div className="flex gap-4">
              {[
                { icon: <FaGithub size={19} />, href: "https://github.com/SameerFeroz663",                          label: "GitHub"   },
                { icon: <FaLinkedin size={19} />, href: "https://www.linkedin.com/in/sameer-feroz-535365255/", label: "LinkedIn" },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  style={{ color: "#6b7280", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

        <div className="hero-animate absolute bottom-8 right-10 md:right-16 hidden md:flex items-center gap-3"
          style={{ animationDelay: "0.85s", color: "#4b5563" }}>
          <span className="w-8 h-px" style={{ background: "#374151" }} />
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        </div>
      </div>

      {/* ── Right: visual panel ── */}
      <div
        className="flex-1 relative flex items-center justify-center px-10 py-14 overflow-hidden hero-animate"
        style={{ background: "#0d0d1f", animationDelay: "0.3s" }}
      >
        {/* Background */}
        <div className="absolute -top-16 right-0 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle,rgba(124,58,237,0.2) 0%,transparent 65%)" }} />
        <div className="absolute bottom-0 -left-16 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle,rgba(109,40,217,0.12) 0%,transparent 65%)" }} />
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle,rgba(255,255,255,0.05) 1px,transparent 1px)", backgroundSize: "28px 28px" }} />
        <div className="absolute left-0 top-0 bottom-0 w-px pointer-events-none"
          style={{ background: "linear-gradient(to bottom,transparent,rgba(124,58,237,0.4) 30%,rgba(124,58,237,0.4) 70%,transparent)" }} />

        {/* All content grouped together */}
        <div className="relative z-10 flex flex-col items-center gap-6 w-full max-w-[300px]">

          {/* Available badge */}
          <div className="flex items-center gap-2.5 text-[11px] px-4 py-2 rounded-full tracking-wide"
            style={{ border: "1px solid rgba(52,211,153,0.22)", background: "rgba(52,211,153,0.06)", color: "#34d399" }}>
            <span className="w-2 h-2 rounded-full shrink-0"
              style={{ background: "#34d399", boxShadow: "0 0 7px #34d399" }} />
            Available for new projects
          </div>

          {/* Avatar */}
          <div className="relative">
            <div className="avatar-pulse w-32 h-32 rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,#7c3aed 0%,#4c1d95 100%)" }}>
              <span className="text-white font-bold tracking-widest"
                style={{ fontSize: "1.8rem", fontFamily: "var(--font-heading)" }}>SF</span>
            </div>
            <div className="absolute -inset-2 rounded-full -z-10"
              style={{ background: "linear-gradient(135deg,rgba(167,139,250,0.2),transparent 55%)", filter: "blur(8px)" }} />
          </div>

          {/* Thin divider */}
          <div className="w-full h-px" style={{ background: "rgba(255,255,255,0.07)" }} />

          {/* Stats 2×2 */}
          <div className="grid grid-cols-2 gap-3 w-full">
            {stats.map((stat, i) => (
              <div key={stat.label} className="py-4 text-center"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <p className="font-bold stat-number leading-none mb-1"
                  style={{ fontSize: "1.9rem", fontFamily: "var(--font-heading)" }}>
                  {stat.number}
                </p>
                <p className="text-[10px] tracking-wide" style={{ color: "#6b7280" }}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Tech chips */}
          <div className="flex flex-wrap justify-center gap-1.5 w-full">
            {["Next.js", "React", "TypeScript", "Node.js", "AI/RAG"].map((t) => (
              <span key={t} className="text-[10px] px-2.5 py-1"
                style={{ border: "1px solid rgba(255,255,255,0.08)", color: "#6b7280" }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg,rgba(124,58,237,0.6),rgba(167,139,250,0.2),transparent)" }} />
      </div>

    </section>
  );
}
