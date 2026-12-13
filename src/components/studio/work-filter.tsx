"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface WorkFilterProps {
  filters: { id: string; label: string }[];
  allLabel: string;
  legend: string;
  countOne: string;
  countMany: string;
  /** Number of tiles per filter id (and "all"). */
  counts: Record<string, number>;
  /** Server-rendered `<li data-areas="a b">` tiles. */
  children: ReactNode;
}

/**
 * Filters server-rendered tiles by area without re-rendering them: it toggles `hidden` on
 * the list items. With JavaScript off, every tile simply stays visible.
 */
export function WorkFilter({ filters, allLabel, legend, countOne, countMany, counts, children }: WorkFilterProps) {
  const [active, setActive] = useState("all");
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const items = Array.from(listRef.current?.querySelectorAll<HTMLElement>("li[data-areas]") ?? []);
    for (const li of items) {
      const show = active === "all" || (li.dataset.areas ?? "").split(" ").includes(active);
      li.hidden = !show;
      if (show) {
        // Tiles that were hidden while scrolling past must still be revealed.
        li.querySelectorAll("[data-clip],[data-reveal]").forEach((el) => el.classList.add("is-in"));
        li.classList.add("is-in");
      }
    }
  }, [active]);

  const options = [{ id: "all", label: allLabel }, ...filters];

  return (
    <div>
      <div className="mb-12 flex flex-col gap-5 sm:mb-16 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label={legend} className="flex flex-wrap gap-2">
          {options.map((option) => {
            const on = option.id === active;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(option.id)}
                className={cn(
                  "label border px-3.5 py-2 transition-colors",
                  on ? "border-volt bg-volt text-on-volt" : "border-line-strong text-ink hover:border-ink",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <p className="label text-muted" role="status" aria-live="polite">
          {`${counts[active]} ${counts[active] === 1 ? countOne : countMany}`}
        </p>
      </div>
      <ul ref={listRef} className="grid gap-x-8 gap-y-14 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
        {children}
      </ul>
    </div>
  );
}
