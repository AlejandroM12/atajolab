"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { HomeCopy } from "@/data/home-copy";
import { skinImages } from "@/data/demo-images";
import { Skin, themes } from "./industry-skins";

interface HeroStageProps {
  copy: HomeCopy;
  industryNames: Record<string, string>;
  contactHref: string;
  servicesHref: string;
}

/**
 * The hero is the demonstration: one brief, six industries. Colour, type and layout of the whole
 * first screen change with the sector. The automatic rotation is slow, stops as soon as the visitor
 * touches anything, and only runs while the hero is on screen.
 */
export function HeroStage({ copy, industryNames, contactHref, servicesHref }: HeroStageProps) {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const [changed, setChanged] = useState(false);
  const paused = useRef(false);
  const visible = useRef(true);
  const root = useRef<HTMLElement>(null);
  const theme = themes[index];

  useEffect(() => {
    // Warm the cache for the next sector only, once the current one has settled.
    const next = themes[(index + 1) % themes.length].id;
    // Late on purpose: the first seconds belong to the first screen.
    const id = window.setTimeout(() => skinImages[next].forEach((n) => { new Image().src = `/images/demo/${n}.webp`; }), 5500);
    return () => window.clearTimeout(id);
  }, [index]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!paused.current && visible.current && document.visibilityState === "visible") {
        setChanged(true);
        setIndex((i) => (i + 1) % themes.length);
      }
    }, 8000);
    return () => window.clearInterval(id);
  }, [auto]);

  const style = { "--hb": theme.bg, "--hf": theme.fg, "--ha": theme.ac, "--hp": theme.panel } as CSSProperties;
  const pick = (i: number) => {
    setAuto(false);
    setChanged(true);
    setIndex(i);
  };

  return (
    <section ref={root} aria-label={copy.eyebrow} className="hs relative overflow-hidden" style={style} data-dark={theme.dark}>
      <div className="wrap grid min-h-[100svh] gap-8 pt-[calc(var(--header-h)+1.5rem)] pb-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-12 lg:pb-10">
        <div className="flex flex-col gap-6 lg:gap-8">
          <p className="label opacity-85" data-intro="">
            {copy.eyebrow}
          </p>
          <h1 className="hs-h1" data-intro="" style={{ "--d": 120 } as CSSProperties}>
            <span className="sr-only">{copy.heroSr}</span>
            <span aria-hidden="true">
              {copy.h1[0]} <span className="hs-h1-2">{copy.h1[1]}</span>
            </span>
          </h1>
          <p className="max-w-md text-lg leading-snug sm:text-xl" data-intro="" style={{ "--d": 260 } as CSSProperties}>
            {copy.lead}
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4" data-intro="" style={{ "--d": 380 } as CSSProperties}>
            <Link href={contactHref} className="hs-btn">
              {copy.cta} <span aria-hidden="true">→</span>
            </Link>
            <Link href={servicesHref} className="link-cta">
              {copy.ctaSecondary}
            </Link>
          </div>
          <div className="hidden lg:block" data-intro="" style={{ "--d": 480 } as CSSProperties}>
            <Chips copy={copy} names={industryNames} index={index} onPick={pick} />
          </div>
        </div>

        <div className="min-w-0" data-intro="" style={{ "--d": 200 } as CSSProperties}>
          <div
            className="hs-stage"
            role="group"
            aria-label={`${copy.conceptTag}: ${industryNames[theme.id]}`}
            onPointerEnter={() => (paused.current = true)}
            onPointerLeave={() => (paused.current = false)}
            onFocusCapture={() => (paused.current = true)}
            onBlurCapture={() => (paused.current = false)}
            onClickCapture={() => setAuto(false)}
          >
            <div className="hs-in" key={theme.id} data-anim={changed || undefined}>
              <Skin id={theme.id} copy={copy} />
            </div>
            <span className="hs-tag label">
              {copy.conceptTag} · {industryNames[theme.id]}
            </span>
          </div>
          <div className="mt-5 lg:hidden">
            <Chips copy={copy} names={industryNames} index={index} onPick={pick} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Chips({ copy, names, index, onPick }: { copy: HomeCopy; names: Record<string, string>; index: number; onPick: (i: number) => void }) {
  return (
    <div>
      <p className="label mb-3 opacity-85">{copy.chipsLabel}</p>
      <ul className="hs-chips">
        {themes.map((t, i) => (
          <li key={t.id}>
            <button type="button" aria-pressed={i === index} onClick={() => onPick(i)} className="hs-chip">
              {names[t.id]}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
