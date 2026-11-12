import Reveal from "./Reveal";

export default function Section({
  id,
  index,
  label,
  children,
}: {
  id: string;
  index: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-line">
      <div className="mx-auto grid max-w-5xl gap-6 px-5 py-16 sm:px-6 sm:py-24 md:grid-cols-[150px_1fr] md:gap-12">
        <div>
          <p className="flex items-center gap-3 font-mono text-xs tracking-wide text-subtle md:sticky md:top-24">
            <span className="text-accent">{index}</span>
            <span className="h-px w-6 bg-line" />
            {label}
          </p>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <Reveal>
      <h2 className="mb-10 text-balance font-serif text-[2rem] leading-[1.15] tracking-[-0.015em] sm:mb-12 sm:text-[2.6rem]">
        {children}
      </h2>
    </Reveal>
  );
}
