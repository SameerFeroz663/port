"use client";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";

const contactInfo = [
  {
    icon: <FaEnvelope />,
    label: "Email",
    value: "ferozsameer07@gmail.com",
    href: "mailto:ferozsameer07@gmail.com",
    description: "Drop me a line anytime",
    color: "#a78bfa",
    glow: "rgba(167,139,250,0.1)",
    border: "rgba(167,139,250,0.25)",
  },
  {
    icon: <FaPhone />,
    label: "Phone",
    value: "+92 313 268 8912",
    href: "tel:+923132688912",
    description: "Available during business hours",
    color: "#34d399",
    glow: "rgba(52,211,153,0.08)",
    border: "rgba(52,211,153,0.22)",
  },
  {
    icon: <FaGithub />,
    label: "GitHub",
    value: "github.com/SameerFeroz663",
    href: "https://github.com/SameerFeroz663",
    description: "Check out my open source work",
    color: "#e2e8f0",
    glow: "rgba(226,232,240,0.06)",
    border: "rgba(226,232,240,0.18)",
  },
  {
    icon: <FaLinkedin />,
    label: "LinkedIn",
    value: "linkedin.com/in/sameer-feroz",
    href: "https://www.linkedin.com/in/sameer-feroz-535365255/",
    description: "Let's connect professionally",
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.08)",
    border: "rgba(56,189,248,0.22)",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6" style={{ background: "#0a0a1a" }}>
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-16 text-center">
          <p className="text-[11px] tracking-[0.32em] uppercase font-medium mb-3" style={{ color: "#7c3aed" }}>
            Get In Touch
          </p>
          <h2
            className="font-bold leading-tight mb-4"
            style={{ fontSize: "clamp(2rem,4vw,3rem)", fontFamily: "var(--font-heading)", color: "#ffffff" }}
          >
            Contact Me
          </h2>
          <p className="text-sm max-w-md mx-auto" style={{ color: "#6b7280" }}>
            Have a project in mind? I&apos;d love to hear from you — reach out through any of the channels below.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contactInfo.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center gap-6 p-7 transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = `1px solid ${item.border}`;
                e.currentTarget.style.background = item.glow;
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = "1px solid rgba(255,255,255,0.07)";
                e.currentTarget.style.background = "rgba(255,255,255,0.025)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {/* Icon box */}
              <div
                className="shrink-0 w-16 h-16 flex items-center justify-center"
                style={{
                  background: `${item.color}10`,
                  border: `1px solid ${item.color}20`,
                  fontSize: 28,
                  color: item.color,
                }}
              >
                {item.icon}
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <p
                  className="text-[10px] tracking-[0.28em] uppercase font-semibold mb-1"
                  style={{ color: item.color }}
                >
                  {item.label}
                </p>
                <p
                  className="text-[15px] font-semibold mb-1 truncate"
                  style={{ fontFamily: "var(--font-heading)", color: "#e2e8f0" }}
                >
                  {item.value}
                </p>
                <p className="text-xs" style={{ color: "#4b5563" }}>
                  {item.description}
                </p>
              </div>

              {/* Arrow indicator */}
              <FaArrowRight
                size={13}
                className="shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-x-2 group-hover:translate-x-0"
                style={{ color: item.color }}
              />
            </a>
          ))}
        </div>

        {/* Bottom tagline */}
        <div className="mt-14 text-center">
          <div className="inline-flex items-center gap-4">
            <span className="h-px w-12" style={{ background: "rgba(255,255,255,0.07)" }} />
            <p className="text-[10px] tracking-[0.3em] uppercase" style={{ color: "#374151" }}>
              Available for freelance &amp; full-time roles
            </p>
            <span className="h-px w-12" style={{ background: "rgba(255,255,255,0.07)" }} />
          </div>
        </div>

      </div>
    </section>
  );
}
