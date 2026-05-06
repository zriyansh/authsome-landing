import { Container } from "./Container";
import { security } from "@/content";

export function SecurityPanel() {
  return (
    <section className="border-b border-border py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[260px_1fr]">
          <div>
            <div className="mb-3 font-mono text-[11px] uppercase tracking-widest text-accent">
              {security.eyebrow}
            </div>
            <h2 className="text-balance text-3xl font-medium tracking-tightest text-text sm:text-4xl">
              {security.title}
            </h2>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {security.bullets.map((b, i) => (
              <li
                key={b}
                className="flex gap-6 py-5 text-text-muted"
              >
                <span className="font-mono text-[11px] text-text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-base leading-relaxed text-text">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
