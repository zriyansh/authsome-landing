"use client";

import { useEffect, useState } from "react";

export type TerminalLine = {
  prompt: string;
  text: string;
  delay: number;
  muted?: boolean;
  success?: boolean;
};

export function Terminal({
  lines,
  className = "",
}: {
  lines: TerminalLine[];
  className?: string;
}) {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    const total = lines.length;
    if (visible >= total) {
      const reset = setTimeout(() => setVisible(0), 4500);
      return () => clearTimeout(reset);
    }
    const next = lines[visible];
    const t = setTimeout(() => setVisible((v) => v + 1), next.delay || 400);
    return () => clearTimeout(t);
  }, [visible, lines]);

  return (
    <div
      className={`overflow-hidden rounded-lg border border-border bg-terminal-bg shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] ${className}`}
    >
      <div className="flex items-center justify-between border-b border-border bg-terminal-chrome px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#2a2a2a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2a2a2a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2a2a2a]" />
        </div>
        <span className="font-mono text-[11px] text-text-faint">
          ~/agents · zsh
        </span>
        <span className="w-12" />
      </div>
      <div className="min-h-[260px] px-5 py-4 font-mono text-[13px] leading-7">
        {lines.slice(0, visible).map((line, i) => (
          <div
            key={i}
            className={`flex gap-2 ${
              line.muted ? "text-text-muted" : "text-text"
            } ${line.success ? "!text-accent" : ""}`}
          >
            {line.prompt && <span className="text-accent">{line.prompt}</span>}
            <span>{line.text}</span>
          </div>
        ))}
        {visible < lines.length && (
          <div className="flex gap-2">
            <span className="text-accent">{lines[visible].prompt || ""}</span>
            <span className="cursor-blink" />
          </div>
        )}
      </div>
    </div>
  );
}
