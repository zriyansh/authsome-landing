import { Container } from "./Container";
import { CopyableCommand } from "./CopyableCommand";
import { Terminal } from "./Terminal";
import { hero, terminalLines } from "@/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border pb-24 pt-20 sm:pt-28">
      <div className="absolute inset-0 -z-10 grid-lines opacity-40" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[460px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_0%,black_45%,transparent_100%)]"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(131, 202, 22, 0.10), transparent 70%)",
        }}
      />
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-text-faint">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {hero.eyebrow}
          </div>
          <h1 className="text-balance text-5xl font-medium leading-[1.05] tracking-tightest text-text sm:text-7xl">
            {hero.headline}
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-text-muted">
            {hero.subhead}
          </p>
          <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <CopyableCommand command={hero.primaryCommand} />
            <a
              href={hero.secondary.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-2 text-sm text-text-muted transition-colors hover:text-text"
            >
              {hero.secondary.label}
              <span aria-hidden className="text-text-faint">→</span>
            </a>
          </div>
          <div className="mt-4 font-mono text-[11px] text-text-faint">
            {hero.meta}
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-3xl">
          <Terminal lines={terminalLines} />
        </div>
      </Container>
    </section>
  );
}
