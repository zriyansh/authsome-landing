import { Container } from "./Container";
import { features } from "@/content";

export function Features() {
  return (
    <section className="border-b border-border py-24 sm:py-32">
      <Container>
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-widest text-accent">
            {features.eyebrow}
          </div>
          <h2 className="text-balance text-3xl font-medium tracking-tightest text-text sm:text-4xl">
            {features.title}
          </h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {features.items.map((item, i) => (
            <div key={item.title} className="flex flex-col gap-3 bg-bg p-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-text-faint">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-base font-medium tracking-tight text-text">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-text-muted">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
