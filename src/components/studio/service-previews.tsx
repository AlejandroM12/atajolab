"use client";

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties } from "react";
import type { HomeCopy } from "@/data/home-copy";
import { Img } from "./industry-skins";

/** Previews only move while they are on screen. */
const Active = createContext(true);

function useTick(ms: number, n: number) {
  const active = useContext(Active);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => window.clearInterval(id);
  }, [ms, n, active]);
  return i;
}

/** A live, conceptual piece for each service. Fills whatever stage it is placed in. */
export function ServicePreview({ id, copy }: { id: string; copy: HomeCopy }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="pv-host" data-active={active}>
      <Active.Provider value={active}>
        <PreviewBody id={id} copy={copy} />
      </Active.Provider>
    </div>
  );
}

function PreviewBody({ id, copy }: { id: string; copy: HomeCopy }) {
  switch (id) {
    case "web":
      return <WebPv t={copy.prev.web} />;
    case "software":
      return <SoftPv t={copy.prev.software} />;
    case "ia":
      return <IaPv t={copy.prev.ia} />;
    case "diseno":
      return <DesignPv t={copy.prev.diseno} />;
    case "video":
      return <VideoPv t={copy.prev.video} />;
    case "productos":
      return <ProductPv t={copy.prev.productos} />;
    default:
      return <AuditPv t={copy.prev.auditoria} />;
  }
}

function WebPv({ t }: { t: HomeCopy["prev"]["web"] }) {
  return (
    <div className="pv pv-web">
      <div className="pv-in">
        <div className="pv-page">
          <div className="pv-scroll">
            <div className="pv-nav">
              <b>{t.brand}</b>
              <span>{t.cards.join("  ·  ")}</span>
            </div>
            <p className="pv-h">{t.h}</p>
            <div className="pv-img">
              <Img name="a-arch" className="sk-fill" />
            </div>
            <div className="pv-grid">
              {t.cards.map((c, i) => (
                <span key={c}>
                  <i>
                    <Img name={["o-talk", "o-hall", "st-desk"][i]} className="sk-fill" />
                  </i>
                  {c}
                </span>
              ))}
            </div>
            <div className="pv-img pv-img-2">
              <Img name="i-living" className="sk-fill" />
            </div>
            <div className="pv-lines">
              <i style={{ width: "80%" }} />
              <i style={{ width: "95%" }} />
              <i style={{ width: "60%" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SoftPv({ t }: { t: HomeCopy["prev"]["software"] }) {
  const hot = useTick(1400, t.rows.length);
  return (
    <div className="pv pv-software">
      <div className="pv-in pv-app">
        <aside>
          {t.side.map((s, i) => (
            <span key={s} data-on={i === 0}>
              {s}
            </span>
          ))}
        </aside>
        <div>
          <p className="pv-title">{t.title}</p>
          <table className="pv-table">
            <thead>
              <tr>
                {t.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((r, i) => (
                <tr key={r[0]} data-hot={i === hot}>
                  <td className="pv-prodcell">
                    <i>
                      <Img name={["g-pizza", "r-sneaker", "m-knit", "g-cake"][i]} className="sk-fill" />
                    </i>
                    {r[0]}
                  </td>
                  <td>
                    <span className="pv-status" data-hot={i === hot}>
                      {r[1]}
                    </span>
                  </td>
                  <td>{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function IaPv({ t }: { t: HomeCopy["prev"]["ia"] }) {
  const step = useTick(1700, 7);
  return (
    <div className="pv pv-ia">
      <div className="pv-in">
        <div className="pv-chat-head">
          <i>
            <Img name="s-doc" className="sk-fill" />
          </i>
          <b>{t.name}</b>
          <span>{t.online}</span>
        </div>
        <div className="pv-chat" key={step === 0 ? "r" : "p"}>
          {step >= 1 && <p className="pv-msg me">{t.q}</p>}
          {step === 1 && <p className="pv-typing"><i /><i /><i /></p>}
          {step >= 2 && <p className="pv-msg bot">{t.a}</p>}
          {step >= 3 && <p className="pv-msg me">{t.u}</p>}
          {step >= 4 && <span className="pv-tool">{t.tool}</span>}
          {step >= 5 && <p className="pv-msg bot">{t.ok}</p>}
        </div>
      </div>
    </div>
  );
}

const palettes = [
  { bg: "#ff5a1f", fg: "#140600", font: "var(--font-display)", sw: ["#140600", "#ffd9c7", "#ffffff"] },
  { bg: "#14120c", fg: "#efeae0", font: "var(--font-serif)", sw: ["#efeae0", "#c4410f", "#8a8472"] },
  { bg: "#3b2bff", fg: "#f4f1ff", font: "var(--font-display)", sw: ["#f4f1ff", "#ffd23f", "#0e0e10"] },
  { bg: "#dfe8c9", fg: "#14200a", font: "var(--font-serif)", sw: ["#14200a", "#2f6b14", "#f1f6e3"] },
];

function DesignPv({ t }: { t: HomeCopy["prev"]["diseno"] }) {
  const p = palettes[useTick(2400, palettes.length)];
  return (
    <div className="pv pv-diseno" style={{ "--pv-bg": p.bg, "--pv-fg": p.fg, "--pv-font": p.font } as CSSProperties}>
      <div className="pv-in">
        <div className="pv-meta">
          {t.labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        <div className="pv-type">{t.sample}</div>
        <div className="pv-swatches">
          {p.sw.map((c) => (
            <i key={c} style={{ background: c }} />
          ))}
        </div>
        <span className="pv-btn">{t.button}</span>
        <div className="pv-poster">
          <Img name="m-teal" className="sk-fill" />
          <span>AtajoLab</span>
        </div>
      </div>
    </div>
  );
}

function VideoPv({ t }: { t: HomeCopy["prev"]["video"] }) {
  const w = useTick(420, t.words.length);
  return (
    <div className="pv pv-video">
      <div className="pv-in pv-vgrid">
        <div className="pv-vleft">
          <p className="pv-file">{t.file}</p>
          <div className="pv-tracks">
            <i>{t.tracks[0]}</i>
            <i>{t.tracks[1]}</i>
            <i>{t.tracks[2]}</i>
            <em />
          </div>
          <div className="pv-formats">
            {t.formats.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </div>
        </div>
        <div className="pv-vphone">
          <div className="pv-screen">
            <Img name="c-music" className="sk-fill" />
            <p>
              {t.words.map((word, i) => (
                <span key={i} data-on={i === w}>
                  {word}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductPv({ t }: { t: HomeCopy["prev"]["productos"] }) {
  const n = useTick(1100, 6);
  return (
    <div className="pv pv-productos">
      <div className="pv-in">
        <div className="pv-card">
          <div className="pv-card-img">
            <Img name="r-oil" className="sk-fill" />
          </div>
          <p className="pv-card-t">{t.tool}</p>
          <div className="pv-range"><i style={{ width: `${30 + ((n * 17) % 60)}%` }} /></div>
          <div className="pv-range"><i style={{ width: `${70 - ((n * 13) % 50)}%` }} /></div>
          <span className="pv-pill">{t.result}</span>
        </div>
        <div className="pv-card pv-card-2">
          <p className="pv-card-t">
            <Img name="r-cream" className="pv-mini" />
            {t.template}
          </p>
          <span className="pv-dl" data-done={n >= 3}>{n >= 3 ? "✓ " : "↓ "}{t.download}</span>
        </div>
      </div>
    </div>
  );
}

function AuditPv({ t }: { t: HomeCopy["prev"]["auditoria"] }) {
  const n = useTick(900, t.items.length + 2);
  return (
    <div className="pv pv-auditoria">
      <div className="pv-in">
        <p className="pv-title">{t.title}</p>
        {t.items.map((item, i) => (
          <div key={item} className="pv-check" data-ok={i < n}>
            <b>{i < n ? "✓" : ""}</b>
            {item}
            <em>{i < n ? t.fixed : t.todo}</em>
          </div>
        ))}
      </div>
    </div>
  );
}
