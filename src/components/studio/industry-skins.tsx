"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { HomeCopy } from "@/data/home-copy";
import { cn } from "@/lib/utils";

import type { SkinId } from "@/data/demo-images";

export type { SkinId };

export interface Theme {
  id: SkinId;
  bg: string;
  fg: string;
  ac: string;
  panel: string;
  dark: boolean;
}

export const themes: Theme[] = [
  { id: "moda", bg: "#e8dccd", fg: "#1c1410", ac: "#b4412b", panel: "#f7f0e6", dark: false },
  { id: "gastronomia", bg: "#1d2a1b", fg: "#f3ead2", ac: "#f2a33a", panel: "#2a3b27", dark: true },
  { id: "inmobiliarias", bg: "#dde6ea", fg: "#0f1c24", ac: "#1f6fb2", panel: "#f3f7f9", dark: false },
  { id: "salud", bg: "#dff0e8", fg: "#0c2a23", ac: "#0f8f6e", panel: "#f4fbf8", dark: false },
  { id: "retail", bg: "#ffd23f", fg: "#16120a", ac: "#d72f1b", panel: "#fff6d6", dark: false },
  { id: "creadores", bg: "#17151f", fg: "#f4f1ff", ac: "#ff4f8b", panel: "#24212f", dark: true },
];


/** Photographs that exist in two widths (480 and 820 px); the rest are small enough for one file. */
const twoWidths = new Set(["m-coat","g-room","i-pool","i-modern","i-night","s-doc","s-doc2","s-care","c-music","a-arch","a-towers","t-lodge","e-study","b-salon","o-hall","o-talk","st-desk","m-rack"]);

export function Img({ name, className, eager, priority, style }: { name: string; className?: string; eager?: boolean; priority?: boolean; style?: CSSProperties }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/images/demo/${name}.webp`} alt="" className={cn("ph-img", className)} loading={eager ? "eager" : "lazy"} fetchPriority={priority ? "high" : eager ? undefined : "low"} decoding="async" draggable={false} style={style} {...(twoWidths.has(name) ? { srcSet: `/images/demo/${name}-480.webp 480w, /images/demo/${name}.webp 820w`, sizes: "(max-width: 1023px) 60vw, 480px" } : {})} />
  );
}

function Bar({ brand, nav, cta }: { brand: string; nav: string[]; cta?: string }) {
  return (
    <div className="sk-bar">
      <b className="sk-brand">{brand}</b>
      <span className="sk-nav">
        {nav.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </span>
      {cta && <span className="sk-pill">{cta}</span>}
    </div>
  );
}

export function Skin({ id, copy }: { id: SkinId; copy: HomeCopy }) {
  const s = copy.stage;
  switch (id) {
    case "moda":
      return <Moda t={s.moda} />;
    case "gastronomia":
      return <Gastro t={s.gastronomia} />;
    case "inmobiliarias":
      return <Inmob t={s.inmobiliarias} />;
    case "salud":
      return <Salud t={s.salud} />;
    case "retail":
      return <Retail t={s.retail} />;
    default:
      return <Creators t={s.creadores} />;
  }
}

const tones = ["none", "hue-rotate(75deg) saturate(0.85)", "grayscale(0.85) contrast(1.05)"];
const modaProducts = ["m-knit", "m-shirts"];

function Moda({ t }: { t: HomeCopy["stage"]["moda"] }) {
  const [tone, setTone] = useState(0);
  const [size, setSize] = useState(1);
  const [added, setAdded] = useState(false);
  return (
    <div className="sk sk-moda">
      <Bar brand={t.brand} nav={t.nav} />
      <div className="sk-moda-body">
        <div className="sk-moda-hero">
          <Img name="m-coat" eager priority className="sk-fill sk-tone" style={{ filter: tones[tone] }} />
          <div className="sk-moda-shade" />
          <div className="sk-moda-cap">
            <small>{t.sub}</small>
            <div className="sk-moda-title">{t.title}</div>
            <span className="sk-link">{t.cta} →</span>
          </div>
        </div>
        <div className="sk-moda-side">
          {t.products.map((p, i) => (
            <div key={p.n} className="sk-prod">
              <div className="sk-prod-img">
                <Img name={modaProducts[i]} eager className="sk-fill" />
              </div>
              <div className="sk-prod-meta">
                <b>{p.n}</b>
                <span>{p.p}</span>
              </div>
            </div>
          ))}
          <div className="sk-opt">
            <div className="sk-dots" role="group" aria-label={t.tag}>
              {t.tones.map((name, i) => (
                <button key={name} type="button" aria-label={name} aria-pressed={i === tone} onClick={() => setTone(i)} style={{ background: ["#b4412b", "#6f8a5a", "#4a5568"][i] }} />
              ))}
            </div>
            <div className="sk-seg" role="group" aria-label={t.sizeLabel}>
              {t.sizes.map((s, i) => (
                <button key={s} type="button" aria-pressed={i === size} onClick={() => setSize(i)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <button type="button" className="sk-pill sk-pill-solid" data-done={added} onClick={() => setAdded(true)}>
            {added ? t.added : t.add}
          </button>
        </div>
      </div>
    </div>
  );
}

const dishImg = ["g-salad", "g-grill", "g-pizza", "g-pasta", "g-cake", "g-pancakes"];

function Gastro({ t }: { t: HomeCopy["stage"]["gastronomia"] }) {
  const [course, setCourse] = useState(0);
  const [people, setPeople] = useState(2);
  const [time, setTime] = useState(1);
  const [done, setDone] = useState(false);
  return (
    <div className="sk sk-gastro">
      <Bar brand={t.brand} nav={t.nav} />
      <div className="sk-gastro-body">
        <div className="sk-gastro-menu">
          <div className="sk-gastro-title">{t.title}</div>
          <div className="sk-tabs" role="group">
            {t.course.map((c, i) => (
              <button key={c} type="button" aria-pressed={i === course} onClick={() => setCourse(i)}>
                {c}
              </button>
            ))}
          </div>
          <ul className="sk-dishes">
            {t.dishes.map(([name, price, c], i) =>
              c === course ? (
                <li key={name}>
                  <Img name={dishImg[i]} className="sk-dish-img" />
                  <span className="sk-dish-name">{name}</span>
                  <i />
                  <b>{price}</b>
                </li>
              ) : null,
            )}
          </ul>
        </div>
        <div className="sk-book">
          <Img name="g-room" className="sk-fill" />
          <div className="sk-book-card">
            <b>{t.book}</b>
            <div className="sk-step">
              <span>{t.people}</span>
              <button type="button" aria-label="−" onClick={() => setPeople((p) => Math.max(1, p - 1))}>−</button>
              <b>{people}</b>
              <button type="button" aria-label="+" onClick={() => setPeople((p) => Math.min(12, p + 1))}>+</button>
            </div>
            <div className="sk-slots" role="group">
              {t.times.map((h, i) => (
                <button key={h} type="button" aria-pressed={i === time} onClick={() => { setTime(i); setDone(false); }}>
                  {h}
                </button>
              ))}
            </div>
            <button type="button" className="sk-pill sk-pill-solid" data-done={done} onClick={() => setDone(true)}>
              {done ? "✓ " : ""}
              {t.cta}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const propImg = ["i-pool", "i-modern", "i-night"];

function Inmob({ t }: { t: HomeCopy["stage"]["inmobiliarias"] }) {
  const [op, setOp] = useState(0);
  const [sel, setSel] = useState(0);
  const p = t.props[sel];
  return (
    <div className="sk sk-inmob">
      <Bar brand={t.brand} nav={t.nav} />
      <div className="sk-inmob-body">
        <div className="sk-inmob-main">
          <Img name={propImg[sel]} eager className="sk-fill" key={sel} />
          <div className="sk-inmob-shade" />
          <span className="sk-tour">▶ {t.tour}</span>
          <div className="sk-inmob-info">
            <b>{op === 0 ? p.price : p.rent}</b>
            <span>{p.name} · {p.where}</span>
            <small>{p.feat}</small>
          </div>
        </div>
        <div className="sk-inmob-side">
          <div className="sk-inmob-title">{t.title}</div>
          <div className="sk-seg" role="group">
            {t.ops.map((o, i) => (
              <button key={o} type="button" aria-pressed={i === op} onClick={() => setOp(i)}>
                {o}
              </button>
            ))}
          </div>
          <div className="sk-thumbs" role="group">
            {t.props.map((q, i) => (
              <button key={q.name} type="button" aria-label={q.name} aria-pressed={i === sel} onClick={() => setSel(i)}>
                <Img name={propImg[i]} className="sk-fill" />
              </button>
            ))}
          </div>
          <span className="sk-pill sk-pill-solid">{t.cta}</span>
        </div>
      </div>
    </div>
  );
}

const slots = ["09:00", "09:30", "10:30", "11:00", "15:00", "16:30"];

function Salud({ t }: { t: HomeCopy["stage"]["salud"] }) {
  const [spec, setSpec] = useState(0);
  const [day, setDay] = useState(2);
  const [slot, setSlot] = useState(3);
  const [done, setDone] = useState(false);
  return (
    <div className="sk sk-salud">
      <Bar brand={t.brand} nav={t.nav} />
      <div className="sk-salud-body">
        <div className="sk-salud-pro">
          <Img name={["s-doc", "s-doc2", "s-care"][spec]} eager className="sk-fill" key={spec} />
          <div className="sk-salud-name">
            <b>{t.pros[spec]}</b>
            <span>{t.specs[spec]}</span>
          </div>
        </div>
        <div className="sk-salud-book">
          <div className="sk-salud-title">{t.title}</div>
          <div className="sk-tabs" role="group">
            {t.specs.map((s, i) => (
              <button key={s} type="button" aria-pressed={i === spec} onClick={() => { setSpec(i); setDone(false); }}>
                {s}
              </button>
            ))}
          </div>
          <div className="sk-days" role="group">
            {t.days.map((d, i) => (
              <button key={d} type="button" aria-pressed={i === day} onClick={() => { setDay(i); setDone(false); }}>
                {d}
                <b>{12 + i}</b>
              </button>
            ))}
          </div>
          <div className="sk-slots" role="group">
            {slots.map((s, i) => (
              <button key={s} type="button" aria-pressed={i === slot} onClick={() => { setSlot(i); setDone(false); }}>
                {s}
              </button>
            ))}
          </div>
          <button type="button" className="sk-confirm" data-done={done} onClick={() => setDone(true)}>
            {done ? "✓ " : ""}
            {t.cta}
          </button>
        </div>
      </div>
    </div>
  );
}

const retailImg = ["r-oil", "r-phones", "r-watch", "r-sneaker", "r-glasses", "r-cream"];

function Retail({ t }: { t: HomeCopy["stage"]["retail"] }) {
  const [cat, setCat] = useState(0);
  const [cart, setCart] = useState(0);
  const items = t.products.map((p, i) => ({ p, i })).filter(({ p }) => cat === 0 || p[2] === cat).slice(0, 6);
  return (
    <div className="sk sk-retail">
      <div className="sk-bar">
        <b className="sk-brand">{t.brand}</b>
        <span className="sk-nav">
          {t.nav.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
        <span className="sk-pill">{t.cart} · {cart}</span>
      </div>
      <div className="sk-retail-top">
        <div className="sk-tabs" role="group">
          {t.cats.map((c, i) => (
            <button key={c} type="button" aria-pressed={i === cat} onClick={() => setCat(i)}>
              {c}
            </button>
          ))}
        </div>
        <span className="sk-promo">{t.promo}</span>
      </div>
      <ul className="sk-grid">
        {items.map(({ p, i }) => (
          <li key={p[0]}>
            <div className="sk-card-img">
              <Img name={retailImg[i]} className="sk-fill" />
            </div>
            <div className="sk-card-meta">
              <span>{p[0]}</span>
              <b>{p[1]}</b>
            </div>
            <button type="button" aria-label={`${t.cta}: ${p[0]}`} onClick={() => setCart((c) => c + 1)}>
              +
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const clipImg = ["c-mic", "c-camera", "c-edit"];

function Creators({ t }: { t: HomeCopy["stage"]["creadores"] }) {
  const [w, setW] = useState(0);
  const [clip, setClip] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setW((x) => (x + 1) % t.captions.length), 520);
    return () => window.clearInterval(id);
  }, [t.captions.length]);
  return (
    <div className="sk sk-creators">
      <Bar brand={t.brand} nav={t.nav} />
      <div className="sk-cr-body">
        <div className="sk-cr-copy">
          <div className="sk-cr-title">{t.title}</div>
          <ul className="sk-clips">
            {t.clips.map((c, i) => (
              <li key={c.t}>
                <button type="button" aria-pressed={i === clip} onClick={() => setClip(i)}>
                  <Img name={clipImg[i]} className="sk-fill" />
                  <span className="sk-clip-d">{c.d}</span>
                  <span className="sk-clip-t">{c.t}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="sk-plat">
            {t.platforms.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
        </div>
        <div className="sk-phone">
          <Img name="c-music" eager className="sk-fill" />
          <div className="sk-phone-shade" />
          <p className="sk-caps">
            {t.captions.map((word, i) => (
              <span key={i} data-on={i === w}>
                {word}
              </span>
            ))}
          </p>
          <span className="sk-rec" aria-hidden="true">
            ● {t.clips[clip].d}
          </span>
        </div>
      </div>
    </div>
  );
}

export type { CSSProperties };
