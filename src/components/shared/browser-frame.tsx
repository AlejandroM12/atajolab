import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Minimal browser window used to frame product screenshots. */
export function BrowserFrame({
  children,
  url,
  className,
}: {
  children: ReactNode;
  url?: string;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden border border-line bg-card shadow-float", className)}>
      <div className="flex h-8 items-center gap-1.5 border-b border-line bg-surface px-3" aria-hidden="true">
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        {url && <span className="label ml-3 truncate text-muted normal-case">{url}</span>}
      </div>
      {children}
    </div>
  );
}
