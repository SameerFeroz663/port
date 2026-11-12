"use client";
import { useEffect, useRef, useState } from "react";
import { FiDownload } from "react-icons/fi";
import { profile } from "../data";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const progressRef = useRef<HTMLDivElement>(null);

  // Scroll state + reading progress bar
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((s): s is HTMLElement => s !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-line bg-bg/80 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5 font-serif text-lg font-medium tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-fg font-serif text-sm text-bg transition-transform duration-300 group-hover:rotate-[-8deg]">
            S
          </span>
          Sameer Feroz
        </a>

        <ul className="hidden items-center gap-1 text-sm md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative rounded-full px-3 py-1.5 transition-colors ${
                  active === l.href ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {l.label}
                <span
                  className={`absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent transition-all duration-300 ${
                    active === l.href ? "opacity-100" : "scale-0 opacity-0"
                  }`}
                />
              </a>
            </li>
          ))}
          <li className="ml-3">
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-1.5 text-fg transition-colors hover:border-fg"
            >
              Resume
              <FiDownload size={13} />
            </a>
          </li>
        </ul>

        <button
          className="-mr-2 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`block h-px w-5 bg-fg transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`block h-px w-5 bg-fg transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu (animated height) */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="border-t border-line px-5 pb-5 pt-2">
            {links.map((l, i) => (
              <li
                key={l.href}
                className={`transition-all duration-300 ${open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"}`}
                style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
              >
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between border-b border-line py-3.5 text-[15px] ${
                    active === l.href ? "text-fg" : "text-muted"
                  }`}
                >
                  {l.label}
                  {active === l.href && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href={profile.resume}
                download
                className="flex items-center justify-center gap-2 rounded-full bg-fg py-3 text-sm font-medium text-bg"
              >
                Download resume
                <FiDownload size={14} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Reading progress */}
      <div
        ref={progressRef}
        className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-accent"
        style={{ transform: "scaleX(0)" }}
      />
    </header>
  );
}
