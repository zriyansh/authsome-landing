"use client";

import { useState } from "react";

export function CopyableCommand({
  command,
  className = "",
}: {
  command: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard may be unavailable */
    }
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      className={`group inline-flex items-center gap-3 rounded-md border border-border bg-surface px-4 py-3 font-mono text-sm text-text transition-colors hover:border-accent/60 ${className}`}
      aria-label="Copy command"
    >
      <span className="text-text-faint">$</span>
      <span>{command}</span>
      <span
        className={`ml-2 font-mono text-[10px] uppercase tracking-widest transition-colors ${
          copied ? "text-accent" : "text-text-faint group-hover:text-text"
        }`}
      >
        {copied ? "copied" : "copy"}
      </span>
    </button>
  );
}
