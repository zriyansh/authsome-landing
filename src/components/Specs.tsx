import { Container } from "./Container";
import { specs } from "@/content";

export function Specs() {
  return (
    <section className="border-b border-border bg-surface/40 py-10">
      <Container>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-5">
          {specs.map((spec) => (
            <div key={spec.label}>
              <div className="font-mono text-2xl font-medium tracking-tightest text-text sm:text-3xl">
                {spec.value}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-text-faint">
                {spec.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
