import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#111122] text-white py-10 px-6 border-t border-white/8">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-xs tracking-wide">
          &copy; {new Date().getFullYear()} Sameer Feroz. All rights reserved.
        </p>

        <div className="flex gap-5">
          {[
            { icon: <FaGithub size={17} />, href: "https://github.com/SameerFeroz663", label: "GitHub" },
            { icon: <FaLinkedin size={17} />, href: "https://www.linkedin.com/in/sameer-feroz-535365255/", label: "LinkedIn" },
          ].map((s, i) => (
            <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="text-gray-500 hover:text-white transition-colors">
              {s.icon}
            </a>
          ))}
        </div>

        <p className="text-gray-600 text-xs">
          Built with Next.js &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
