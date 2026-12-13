import { cn } from "@/lib/utils";

export function ProjectDisclaimers({ items, title, className }: { items: string[]; title: string; className?: string }) {
  if (items.length === 0) return null;
  return (
    <div className={cn("border-l-2 border-volt pl-5", className)}>
      <p className="label text-muted">/ {title}</p>
      <ul className="mt-3 space-y-2 text-base leading-relaxed text-ink-soft">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
