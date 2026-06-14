import Image from "next/image";

const projects = [
  {
    title: "Redline Command",
    category: "AI Simulation Platform",
    tags: ["AI / TTS", "Real-time", "Role-based"],
    description:
      "AI-powered fire incident simulation where admins create scenarios, AI generates voice scripts, and bots execute them in real-time. You play Incident Commander, dispatching units and being scored on your decisions.",
    url: "https://redline-comand.mooo.com",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&h=420&fit=crop",
  },
  {
    title: "10 Homeowners",
    category: "Landing Page",
    tags: ["Next.js", "HubSpot CRM", "Lead Gen"],
    description:
      "High-converting landing page with an interactive quiz that captures homeowner data and syncs lead results directly into HubSpot CRM for automated follow-up.",
    url: "https://10homeowners.vercel.app/",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=700&h=420&fit=crop",
  },
  {
    title: "Chase Health",
    category: "Health Tech Platform",
    tags: ["Women's Health", "Telehealth", "SaaS"],
    description:
      "Virtual women's health platform specializing in metabolic health and menopause care — delivering personalized, education-first support for hormonal and metabolic needs.",
    url: "https://chasehealthco.ca/",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&h=420&fit=crop",
  },
  {
    title: "Fairway Realty Group",
    category: "Real Estate Platform",
    tags: ["MLS API", "Twilio SMS", "BoldSign", "Realtor.com"],
    description:
      "Wisconsin flat-fee brokerage with live MLS / Realtor.com syndication, Twilio SMS automation, and BoldSign e-signatures for end-to-end contract workflows.",
    url: "https://fairwayrealtygroup.org",
    img: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=700&h=420&fit=crop",
  },
  {
    title: "RiderSurance",
    category: "AI Benefits Assistant",
    tags: ["RAG", "AI Chat", "Insurance"],
    description:
      "RAG-powered benefits assistant with an AI chat interface that answers employee questions about health insurance enrollment, deductibles, and coverage — accurately and instantly.",
    url: "https://ridersurance.app.bp-assist.com/",
    img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=700&h=420&fit=crop",
  },
  {
    title: "Vamos Spanish",
    category: "EdTech Platform",
    tags: ["Language Learning", "EdTech", "Web App"],
    description:
      "Spanish language learning platform offering immersive, structured learning experiences for students at all levels — built for engagement and real-world retention.",
    url: "https://go.vamospanish.com",
    img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=700&h=420&fit=crop",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-[#13132a] py-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-16">
          <p className="text-purple-400 text-[11px] tracking-[0.3em] uppercase font-medium mb-3">
            Selected Work
          </p>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <h2
              className="text-white text-4xl font-bold leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Projects I&apos;ve Built
            </h2>
            <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
              Live, production applications shipped for real clients.
            </p>
          </div>
          <div className="mt-6 h-px w-full bg-white/6" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {projects.map((p, i) => (
            <article
              key={i}
              className="group bg-[#13132a] flex flex-col hover:bg-[#17173a] transition-colors duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  unoptimized
                />
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-300 group-hover:opacity-60"
                  style={{ background: "linear-gradient(to top, #13132a 0%, transparent 55%)" }}
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                {/* Index + Category row */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-purple-400 text-[10px] tracking-[0.25em] uppercase font-semibold">
                    {p.category}
                  </span>
                  <span
                    className="text-white/10 text-2xl font-bold leading-none select-none"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="text-white text-[17px] font-semibold mb-3 leading-snug"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {p.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-[13px] leading-relaxed mb-5 flex-1">
                  {p.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] text-gray-600 border border-white/8 px-2 py-0.5 tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12px] text-gray-500 hover:text-white transition-colors duration-200 group/link w-fit"
                >
                  View Live
                  <span className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
