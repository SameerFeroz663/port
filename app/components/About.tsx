import Section, { SectionTitle } from "./Section";

const focus = [
  {
    title: "LLM systems",
    desc: "RAG over private documents, vector search, tool calling and MCP servers that let models take real actions safely.",
  },
  {
    title: "Deep learning",
    desc: "PyTorch models for computer vision, from MLP and CNN baselines to fine-tuned pretrained networks.",
  },
  {
    title: "Production delivery",
    desc: "Models served behind FastAPI and Node.js, with Next.js frontends, deployed and maintained on real infrastructure.",
  },
];

export default function About() {
  return (
    <Section id="about" index="01" label="About">
      <SectionTitle>
        Software engineer by trade, <em className="text-muted">ML engineer by focus.</em>
      </SectionTitle>

      <div className="max-w-2xl space-y-5 text-base leading-relaxed text-muted">
        <p>
          I spent my first years shipping full-stack products for real clients: real estate
          platforms, health tech, SaaS billing, and a long list of third-party integrations. That
          work taught me how software behaves once real users depend on it.
        </p>
        <p>
          Today I bring that discipline to machine learning. I build LLM-powered assistants that
          answer from a company&apos;s own documents, agents that can do work with a human still
          in the loop, and deep learning models that I train, evaluate and serve myself.
        </p>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
        {focus.map((f) => (
          <div key={f.title} className="bg-surface p-6">
            <h3 className="mb-2 text-sm font-medium">{f.title}</h3>
            <p className="text-sm leading-relaxed text-muted">{f.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
