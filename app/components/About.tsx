import { FiCpu, FiLayers, FiServer } from "react-icons/fi";
import Section, { SectionTitle } from "./Section";
import Reveal from "./Reveal";

const focus = [
  {
    icon: <FiCpu size={18} />,
    title: "LLM systems",
    desc: "RAG over private documents, vector search, tool calling and MCP servers that let models take real actions safely.",
  },
  {
    icon: <FiLayers size={18} />,
    title: "Deep learning",
    desc: "Computer vision models in PyTorch and Keras, from MLP and CNN baselines to fine-tuned ResNet18 and MobileNetV2.",
  },
  {
    icon: <FiServer size={18} />,
    title: "Production delivery",
    desc: "Models served behind FastAPI, Flask and Node.js, with Next.js frontends, deployed on real infrastructure.",
  },
];

export default function About() {
  return (
    <Section id="about" index="01" label="About">
      <SectionTitle>
        Software engineer by trade, <em className="text-muted">ML engineer by focus.</em>
      </SectionTitle>

      <Reveal className="max-w-2xl space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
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
      </Reveal>

      <div className="mt-12 grid gap-3 sm:mt-14 sm:grid-cols-3">
        {focus.map((f, i) => (
          <Reveal key={f.title} delay={i * 90}>
            <div className="group h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
              <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-105">
                {f.icon}
              </span>
              <h3 className="mb-2 font-medium">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{f.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
