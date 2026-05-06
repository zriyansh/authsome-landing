import { Container } from "./Container";
import { architecture } from "@/content";

export function Architecture() {
  return (
    <section className="border-b border-border py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[260px_1fr]">
          <div>
            <div className="mb-3 font-mono text-[11px] uppercase tracking-widest text-accent">
              {architecture.eyebrow}
            </div>
            <h2 className="text-balance text-3xl font-medium tracking-tightest text-text sm:text-4xl">
              {architecture.title}
            </h2>
            <p className="mt-4 text-text-muted">{architecture.caption}</p>
          </div>
          <div className="overflow-hidden rounded-lg border border-border">
            {architecture.layers.map((layer, i) => (
              <div
                key={layer.name}
                className={`grid grid-cols-[120px_1fr] items-baseline gap-4 px-6 py-5 sm:grid-cols-[160px_1fr] ${
                  i !== 0 ? "border-t border-border" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-text-faint">
                    L{i + 1}
                  </span>
                  <span className="font-mono text-sm text-text">
                    {layer.name}
                  </span>
                </div>
                <div className="text-sm text-text-muted">{layer.body}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
