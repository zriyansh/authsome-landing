import { Container } from "./Container";
import { CopyableCommand } from "./CopyableCommand";
import { footerCta } from "@/content";

export function FooterCTA() {
  return (
    <section className="border-b border-border py-28 sm:py-36">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 className="text-balance text-4xl font-medium leading-[1.05] tracking-tightest text-text sm:text-6xl">
            {footerCta.headline}
          </h2>
          <div className="flex flex-col items-start gap-4">
            <CopyableCommand command={footerCta.command} />
            <div className="flex items-center gap-5 font-mono text-[11px] text-text-faint">
              <a
                href={footerCta.docs}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-text"
              >
                docs →
              </a>
              <a
                href={footerCta.github}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-text"
              >
                github →
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
