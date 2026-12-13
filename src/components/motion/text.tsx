import { Fragment, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface LinesProps {
  /** One entry per visual line. Each slides up from its own mask. */
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  /** Extra delay in ms. */
  delay?: number;
  id?: string;
  /** Above the fold: animate with CSS on load instead of waiting for the scroll observer. */
  intro?: boolean;
}

/** Headline split in masked lines. The text stays one readable heading for assistive tech. */
export function Lines({ lines, as: Tag = "h2", className, delay = 0, id, intro }: LinesProps) {
  return (
    <Tag id={id} className={className} data-lines="" data-intro={intro ? "" : undefined} style={{ "--d": delay } as React.CSSProperties}>
      {lines.map((line, i) => (
        <Fragment key={i}>
          <span className="line-mask">
            <span style={{ "--i": i } as React.CSSProperties}>{line}</span>
          </span>
          {/* Lines are blocks; the space keeps the heading's text readable as one sentence. */}
          {i < lines.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}

/** Paragraph whose words light up with scroll progress (written to --p by the motion controller). */
export function ScrubText({ text, as: Tag = "p", className }: { text: string; as?: ElementType; className?: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <Tag className={cn(className)} data-scrub="">
      {words.map((word, i) => (
        <span key={i} className="w" style={{ "--i": i, "--n": words.length } as React.CSSProperties}>
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

/** Wrapper that fades and rises into view. */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className,
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  return (
    <Tag className={className} data-reveal="" style={{ "--d": delay } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
