import { Container } from "./Container";
import { codeSplit } from "@/content";

export function CodeSplit() {
  return (
    <section className="border-b border-border py-24 sm:py-32">
      <Container>
        <div className="mb-10 max-w-2xl">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-widest text-accent">
            {codeSplit.eyebrow}
          </div>
          <h2 className="text-balance text-3xl font-medium tracking-tightest text-text sm:text-4xl">
            {codeSplit.title}
          </h2>
          <p className="mt-4 text-text-muted">{codeSplit.caption}</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="overflow-hidden rounded-lg border border-border bg-terminal-bg">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5 font-mono text-[11px] text-text-faint">
              <span>agent.py</span>
              <span>python</span>
            </div>
            <pre className="overflow-x-auto px-5 py-4 font-mono text-[13px] leading-6 text-text">
              <code>{codeSplit.code}</code>
            </pre>
          </div>
          <div className="overflow-hidden rounded-lg border border-border bg-terminal-bg">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5 font-mono text-[11px] text-text-faint">
              <span>~/agents · zsh</span>
              <span>shell</span>
            </div>
            <div className="px-5 py-4 font-mono text-[13px] leading-7">
              <div className="flex gap-2">
                <span className="text-accent">$</span>
                <span className="text-text">{codeSplit.command}</span>
              </div>
              <div className="mt-3 text-text-muted">→ proxy bound to 127.0.0.1:53317</div>
              <div className="text-text-muted">→ injecting Authorization for api.openai.com</div>
              <div className="text-text-muted">
                → OPENAI_API_KEY in process: <span className="text-accent">authsome-proxy-managed</span>
              </div>
              <div className="mt-3 text-text">Hello from authsome.</div>
              <div className="mt-3 text-text-faint">[exit 0]</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
