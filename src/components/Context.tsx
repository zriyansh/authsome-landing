import { Container } from "./Container";
import { context } from "@/content";

export function Context() {
  return (
    <section className="border-b border-border py-24 sm:py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[200px_1fr]">
          <div className="font-mono text-[11px] uppercase tracking-widest text-accent">
            {context.eyebrow}
          </div>
          <p className="max-w-3xl text-pretty text-xl leading-relaxed text-text sm:text-2xl">
            {context.body}
          </p>
        </div>
      </Container>
    </section>
  );
}
