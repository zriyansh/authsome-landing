import Link from "next/link";
import { Container } from "./Container";
import { nav } from "@/content";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-bg/85 backdrop-blur-md">
      <Container>
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="font-mono text-sm text-text">
            authsome<span className="text-accent">.</span>
          </Link>
          <nav className="flex items-center gap-7">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[12px] text-text-muted transition-colors hover:text-text"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </Container>
    </header>
  );
}
