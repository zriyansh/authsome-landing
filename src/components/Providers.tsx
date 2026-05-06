import { Container } from "./Container";
import { providers } from "@/content";

function Group({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between border-b border-border pb-3">
        <span className="font-mono text-[11px] uppercase tracking-widest text-text-faint">
          {label}
        </span>
        <span className="font-mono text-[11px] text-text-faint">
          {String(items.length).padStart(2, "0")}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 md:grid-cols-4">
        {items.map((p) => (
          <div key={p} className="font-mono text-sm text-text-muted">
            {p}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Providers() {
  return (
    <section className="border-b border-border py-24 sm:py-32">
      <Container>
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-widest text-accent">
            {providers.eyebrow}
          </div>
          <h2 className="text-balance text-3xl font-medium tracking-tightest text-text sm:text-4xl">
            {providers.title}
          </h2>
          <p className="mt-4 text-text-muted">{providers.caption}</p>
        </div>
        <div className="grid gap-12 lg:grid-cols-2">
          <Group label="OAuth2" items={providers.oauth} />
          <Group label="API key" items={providers.apiKey} />
        </div>
      </Container>
    </section>
  );
}
