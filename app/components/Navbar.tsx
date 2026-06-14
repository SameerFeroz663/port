"use client";
import { useState } from "react";

const navLinks = [
  { label: "About Me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1a1a2e] text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 font-bold text-lg tracking-wide">
          <span className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center text-sm font-black">S</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-gray-300 hover:text-white transition-colors">{l.label}</a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 text-sm font-semibold tracking-wide transition-all duration-200"
          style={{
            fontFamily: "var(--font-heading)",
            border: "1px solid rgba(167,139,250,0.5)",
            color: "#c4b5fd",
            padding: "7px 20px",
            background: "rgba(124,58,237,0.08)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#7c3aed";
            e.currentTarget.style.color = "#fff";
            e.currentTarget.style.borderColor = "#7c3aed";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(124,58,237,0.08)";
            e.currentTarget.style.color = "#c4b5fd";
            e.currentTarget.style.borderColor = "rgba(167,139,250,0.5)";
          }}
        >
          Hire Me
        </a>

        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#1a1a2e] border-t border-white/10 px-6 pb-4">
          <ul className="flex flex-col gap-3 pt-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-gray-300 hover:text-white" onClick={() => setOpen(false)}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href="#contact" className="inline-block bg-white text-[#1a1a2e] px-4 py-1.5 text-sm font-semibold hover:bg-purple-500 hover:text-white transition-colors" onClick={() => setOpen(false)}>Hire Me</a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
