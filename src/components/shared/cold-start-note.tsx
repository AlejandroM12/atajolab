import { cn } from "@/lib/utils";

/**
 * Discreet notice for apps hosted on servers that sleep when idle (e.g. Render Free).
 * Shown only next to the links that lead to those apps.
 */
export function ColdStartNote({ text, className }: { text: string; className?: string }) {
  return (
    <p className={cn("flex items-start gap-2.5 text-sm leading-snug text-muted", className)}>
      <span aria-hidden="true" className="label mt-0.5 shrink-0 text-brand-600">
        ◷
      </span>
      <span>{text}</span>
    </p>
  );
}
