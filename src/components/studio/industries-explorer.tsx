"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import type { HomeCopy } from "@/data/home-copy";
import type { AreaId } from "@/data/studio";
import { themeStyle, type Theme } from "@/lib/themes";
import { Img, Skin, themes as heroThemes, type SkinId } from "./industry-skins";

const posterPhoto: Record<string, string> = {
  profesionales: "o-talk",
  arquitectura: "a-arch",
  belleza: "b-salon",
  turismo: "t-lodge",
  educacion: "e-study",
  empresas: "o-hall",
  industria: "a-towers",
  startups: "st-desk",
  emprendedores: "m-rack",
};

interface Industry {
  id: string;
  name: string;
  areas: AreaId[];
  items: string[];
}

const skinned = new Set<string>(["moda", "gastronomia", "inmobiliarias", "salud", "retail", "creadores"]);
const heroTheme = Object.fromEntries(heroThemes.map((t) => [t.id, t]));

// Sectors without their own demo still get their own colour world and a typographic poster.
const palette: Record<string, Theme> = {
  profesionales: { bg: "#e6e0d2", fg: "#14120c", ac: "#3b2bff", panel: "#f4efe3" },
  arquitectura: { bg: "#2b2a28", fg: "#efeae0", ac: "#e0a458", panel: "#3a3835" },
  belleza: { bg: "#f1d3d0", fg: "#3a1613", ac: "#b2325b", panel: "#fae9e7" },
  turismo: { bg: "#bfe3ea", fg: "#0b2a33", ac: "#0b7a99", panel: "#e1f3f6" },
  educacion: { bg: "#3b2bff", fg: "#ffffff", ac: "#ffd23f", panel: "#2a1fc7" },
  empresas: { bg: "#0e0e10", fg: "#efeae0", ac: "#8d83ff", panel: "#1b1b22" },
  industria: { bg: "#c9c4b8", fg: "#14120c", ac: "#9a3009", panel: "#dedacf" },
  startups: { bg: "#ff5a1f", fg: "#140600", ac: "#ffffff", panel: "#ff7d4a" },
  emprendedores: { bg: "#f4e3a3", fg: "#2a2105", ac: "#c4410f", panel: "#fbf1c9" },
};

const areaColor: Record<AreaId, string> = {
  web: "#ff5a1f",
  software: "#8d83ff",
  ia: "#ffd23f",
  diseno: "#ff4f8b",
  video: "#ff4f8b",
  productos: "#7bb33a",
  auditoria: "#0f8f6e",
};

function themeFor(id: string): Theme {
  const h = heroTheme[id];
  return h ? { bg: h.bg, fg: h.fg, ac: h.ac, panel: h.panel } : palette[id];
}

export function IndustriesExplorer({
  industries,
  areaNames,
  copy,
  contactHref,
  header,
}: {
  industries: Industry[];
  areaNames: Record<AreaId, string>;
  copy: HomeCopy;
  contactHref: string;
  header: ReactNode;
}) {
  const [i, setI] = useState(0);
  const cur = industries[i];
  const theme = themeFor(cur.id);

  return (
    <div className="hs ind-band" style={themeStyle(theme)} data-dark={cur.id === "gastronomia" || cur.id === "creadores"}>
      <div className="wrap py-16 sm:py-24">
        {header}
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <ul className="ind-list">
            {industries.map((ind, n) => (
              <li key={ind.id}>
                <button type="button" className="ind-btn" aria-pressed={n === i} onClick={() => setI(n)}>
                  <span className="label hidden w-6 lg:inline">{String(n + 1).padStart(2, "0")}</span>
                  {ind.name}
                </button>
              </li>
            ))}
            <li>
              <Link href={contactHref} className="ind-btn ind-other">
                {copy.indOther} →
              </Link>
            </li>
          </ul>
          <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
            <div className="hs-stage" role="group" aria-label={`${copy.conceptTag}: ${cur.name}`}>
              <div className="hs-in" key={cur.id}>
                {skinned.has(cur.id) ? <Skin id={cur.id as SkinId} copy={copy} /> : <Poster id={cur.id} name={cur.name} items={cur.items} areas={cur.areas.map((a) => areaNames[a])} />}
              </div>
              <span className="hs-tag label">
                {copy.conceptTag} · {cur.name}
              </span>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <ul key={cur.id} className="grid gap-x-8 sm:grid-cols-2">
                {cur.items.map((item, n) => (
                  <li key={item} className="ind-item" style={{ animationDelay: `${n * 70}ms` }}>
                    <span className="size-2.5 shrink-0 rounded-full" style={{ background: areaColor[cur.areas[n % cur.areas.length]] }} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href={`${contactHref}?brief=${encodeURIComponent(`${copy.indCta} ${cur.name}: `)}`} className="hs-btn w-fit">
                {copy.indCta} {cur.name.toLowerCase()} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Poster({ id, name, items, areas }: { id: string; name: string; items: string[]; areas: string[] }) {
  return (
    <div className="ind-poster">
      <Img name={posterPhoto[id]} className="sk-fill" />
      <i className="ind-poster-shade" />
      <span className="label">{areas.join(" · ")}</span>
      <p className="ind-poster-name">{name}</p>
      <ul>
        {items.slice(0, 3).map((it) => (
          <li key={it} style={{ "--k": it.length } as CSSProperties}>
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
