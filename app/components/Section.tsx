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
      <div className="mx-auto grid max-w-5xl gap-8 px-6 py-20 sm:py-24 md:grid-cols-[160px_1fr] md:gap-12">
        <div>
          <p className="font-mono text-xs tracking-wide text-subtle md:sticky md:top-24">
            <span className="text-accent">{index}</span> / {label}
          </p>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-10 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
      {children}
    </h2>
  );
}
