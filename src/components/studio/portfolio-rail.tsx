"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PortfolioCopy, PortfolioItem } from "@/data/portfolio";

/**
 * Horizontal rail of sector cards. Native scroll-snap does the work (swipe on touch,
 * wheel or drag on desktop); the arrow buttons only scroll one card and reflect the ends.
 */
export function PortfolioRail({ items, copy }: { items: PortfolioItem[]; copy: PortfolioCopy }) {
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    el.scrollBy({ left: dir * ((card?.clientWidth ?? el.clientWidth) + gap), behavior });
  };

  return (
    <div className="pf-rail-wrap">
      <ul ref={rail} className="pf-rail" aria-label={copy.railLabel} onScroll={measure} tabIndex={0}>
        {items.map((item, i) => (
          <li key={item.id} className="pf-card">
            <div className="pf-shot">
              <Image
                src={item.image.src}
                alt={item.alt}
                width={item.image.width}
                height={item.image.height}
                sizes="(min-width: 1024px) 560px, 84vw"
                loading={i === 0 ? "eager" : "lazy"}
                className="pf-img"
              />
              <span className="pf-badge">{copy.proposalBadge}</span>
            </div>
            <div className="pf-body">
              <p className="label text-muted">
                ({String(i + 1).padStart(2, "0")}) · {item.sector}
              </p>
              <h3 className="t-md mt-3">{item.title}</h3>
              <p className="mt-3 leading-snug text-muted">{item.description}</p>
              <ul className="pf-tags">
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
      <div className="pf-nav">
        <button type="button" onClick={() => step(-1)} disabled={edge.start} aria-label={copy.prev} className="pf-arrow">
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>
        <button type="button" onClick={() => step(1)} disabled={edge.end} aria-label={copy.next} className="pf-arrow">
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}
