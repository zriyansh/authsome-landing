import { Container } from "./Container";
import { faq } from "@/content";

export function FAQ() {
  return (
    <section className="border-b border-border py-24 sm:py-32">
      <Container>
        <div className="mb-12">
          <div className="font-mono text-[11px] uppercase tracking-widest text-accent">
            {faq.eyebrow}
          </div>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {faq.items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left transition-colors hover:bg-surface/30 [&::-webkit-details-marker]:hidden">
                <span className="text-base font-medium text-text sm:text-lg">
                  {item.q}
                </span>
                <span className="font-mono text-text-faint transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="pb-6 pr-12 text-base leading-relaxed text-text-muted">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
