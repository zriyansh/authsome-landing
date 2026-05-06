import { Container } from "./Container";
import { footer } from "@/content";

export function Footer() {
  return (
    <footer className="py-10">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="font-mono text-[11px] text-text-faint">
            {footer.copyright}
          </div>
          <div className="flex items-center gap-6">
            {footer.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] text-text-faint transition-colors hover:text-text"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
