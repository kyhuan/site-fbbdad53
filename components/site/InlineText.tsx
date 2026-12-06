// Tiny inline renderer for the approved copy: body strings may carry
// markdown-style links [text](url), which open in a new tab.
import type { ReactNode } from "react";

export function InlineText({ text }: { text: string }): ReactNode {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return part;
        return (
          <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">
            {m[1]}
          </a>
        );
      })}
    </>
  );
}

/** A body string as paragraphs (blank line = paragraph break). */
export function Body({ text }: { text: string }): ReactNode {
  const paragraphs = text.split(/\n\n+/).filter(Boolean);
  return (
    <>
      {paragraphs.map((p, i) => (
        <p key={i}>
          <InlineText text={p} />
        </p>
      ))}
    </>
  );
}
