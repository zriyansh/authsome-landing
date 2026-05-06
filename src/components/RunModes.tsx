import { Container } from "./Container";
import { runModes } from "@/content";

export function RunModes() {
  return (
    <section className="border-b border-border py-24 sm:py-32">
      <Container>
        <div className="mb-10 max-w-2xl">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-widest text-accent">
            {runModes.eyebrow}
          </div>
          <h2 className="text-balance text-3xl font-medium tracking-tightest text-text sm:text-4xl">
            {runModes.title}
          </h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {runModes.items.map((mode) => (
            <div
              key={mode.label}
              className="flex flex-col gap-5 rounded-lg border border-border bg-surface p-7"
            >
              <div className="font-mono text-[11px] uppercase tracking-widest text-text-faint">
                {mode.label}
              </div>
              <div className="rounded-md border border-border bg-bg px-4 py-3 font-mono text-[13px] text-text">
                <span className="text-text-faint">$ </span>
                {mode.command}
              </div>
              <p className="text-sm leading-relaxed text-text-muted">
                {mode.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
