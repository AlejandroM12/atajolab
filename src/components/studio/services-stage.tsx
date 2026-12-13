"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { HomeCopy } from "@/data/home-copy";
import { areaThemes, themeStyle } from "@/lib/themes";
import { ServicePreview } from "./service-previews";

export interface StageArea {
  id: string;
  number: string;
  title: string;
  tagline: string;
  items: string[];
  href: string;
}

/**
 * Services as a chapter of its own: the whole band takes the colour of the selected service,
 * exactly like the hero does with industries, and the stage shows a live piece of that service.
 */
export function ServicesStage({ areas, copy, header }: { areas: StageArea[]; copy: HomeCopy; header?: ReactNode }) {
  const [open, setOpen] = useState(0);
  const active = areas[open];
  const theme = areaThemes[active.id];

  return (
    <div className="hs sv-band" style={themeStyle(theme)}>
      <div className="wrap py-16 sm:py-24">
        {header && <div className="mb-10 sm:mb-14">{header}</div>}
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <ul className="sv-list">
          {areas.map((area, i) => {
            const isOpen = i === open;
            return (
              <li key={area.id}>
                <button type="button" className="sv-row" aria-expanded={isOpen} aria-controls={`sv-${area.id}`} onClick={() => setOpen(i)}>
                  <span className="label opacity-85">{area.number}</span>
                  <span className="sv-name">{area.title}</span>
                  <span className="sv-plus" aria-hidden="true" />
                </button>
                <div id={`sv-${area.id}`} className="svx-detail" data-open={isOpen} role="region" aria-label={area.title} inert={!isOpen}>
                  <div>
                    <div className="grid gap-5 pb-7 sm:pl-[3.4rem]">
                      <p className="max-w-md text-lg leading-snug">{area.tagline}</p>
                      <ul className="flex flex-wrap gap-2">
                        {area.items.map((item) => (
                          <li key={item} className="sv-chip">
                            {item}
                          </li>
                        ))}
                      </ul>
                      <Link href={area.href} className="link-cta w-fit">
                        {copy.servicesMore} <span aria-hidden="true">→</span>
                      </Link>
                      <div className="hs-stage lg:hidden" aria-hidden="true">
                        {isOpen && <ServicePreview id={area.id} copy={copy} />}
                        <span className="hs-tag label">{copy.conceptTag}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="hidden lg:block">
          <div className="sticky top-[calc(var(--header-h)+1.5rem)]" aria-hidden="true">
            <div className="hs-stage">
              <ServicePreview key={active.id} id={active.id} copy={copy} />
              <span className="hs-tag label">
                {copy.conceptTag} · {active.title}
              </span>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
