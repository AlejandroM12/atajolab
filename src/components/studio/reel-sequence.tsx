"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { HomeCopy } from "@/data/home-copy";
import { Img } from "./industry-skins";

const durations = [2800, 2800, 2600, 2600, 2800, 2000];

/**
 * A 14 second visual summary that plays by itself while it is on screen, without sound,
 * and can be paused. No video file: every scene is plain markup and CSS.
 */
export function ReelSequence({ copy, contactHref }: { copy: HomeCopy; contactHref: string }) {
  const r = copy.reel;
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const hover = useRef(false);
  const visible = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (m.matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setReduced(true);
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        setTick((t) => t + 1);
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible.current) return;
    const id = window.setTimeout(() => {
      if (hover.current) setTick((t) => t + 1);
      else setScene((s) => (s + 1) % durations.length);
    }, durations[scene]);
    return () => window.clearTimeout(id);
  }, [scene, playing, tick]);

  const style = { "--dur": `${durations[scene]}ms` } as CSSProperties;

  return (
    <div
      ref={root}
      className="rs"
      role="group"
      aria-label={r.label}
      onPointerEnter={() => (hover.current = true)}
      onPointerLeave={() => (hover.current = false)}
    >
      <div className="rs-stage" style={style} data-scene={scene} data-reduced={reduced}>
        <div className="rs-in" key={scene} aria-hidden={scene !== 5}>
          {scene === 0 && <SceneWeb t={r} />}
          {scene === 1 && <SceneSoft t={r} />}
          {scene === 2 && <SceneAi t={r} chat={copy.prev.ia} />}
          {scene === 3 && <SceneDesign t={r} />}
          {scene === 4 && <SceneVideo t={r} words={copy.prev.video.words} />}
          {scene === 5 && <SceneEnd t={r} href={contactHref} />}
        </div>
        <span className="hs-tag label">{copy.conceptTag}</span>
      </div>
      <div className="rs-ctl">
        <button type="button" className="rs-pause" onClick={() => setPlaying((p) => !p)}>
          <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
          <span className="sr-only">{playing ? r.pause : r.play}</span>
        </button>
        <ol className="rs-seg">
          {durations.map((d, i) => (
            <li key={i}>
              <button type="button" aria-label={`${i + 1} / ${durations.length}`} aria-current={i === scene} onClick={() => setScene(i)} data-state={i < scene ? "done" : i === scene ? "now" : "next"}>
                <i style={i === scene && playing ? ({ animationDuration: `${d}ms` } as CSSProperties) : undefined} />
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

type T = HomeCopy["reel"];

function SceneWeb({ t }: { t: T }) {
  return (
    <div className="rsc rsc-web">
      <h3 className="rs-title">
        {t.web[0]} <em>{t.web[1]}</em>
      </h3>
      <div className="rs-strips">
        <div style={{ "--k": 0 } as CSSProperties}>
          <Img name="a-arch" className="sk-fill" />
        </div>
        <div style={{ "--k": 1 } as CSSProperties}>
          <Img name="i-pool" className="sk-fill" />
        </div>
        <div style={{ "--k": 2 } as CSSProperties}>
          <Img name="m-coat" className="sk-fill" />
        </div>
      </div>
    </div>
  );
}

function SceneSoft({ t }: { t: T }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setOn(true), 1200);
    return () => window.clearTimeout(id);
  }, []);
  const imgs = ["g-pizza", "r-sneaker", "m-knit"];
  return (
    <div className="rsc rsc-soft">
      <h3 className="rs-title">
        {t.soft[0]} <em>{t.soft[1]}</em>
      </h3>
      <ul className="rs-rows" data-on={on}>
        {t.softRows.map((row, i) => (
          <li key={row}>
            <i>
              <Img name={imgs[i]} className="sk-fill" eager />
            </i>
            <span>{row}</span>
            <b>{t.softStatus[i]}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SceneAi({ t, chat }: { t: T; chat: HomeCopy["prev"]["ia"] }) {
  return (
    <div className="rsc rsc-ai">
      <h3 className="rs-title">
        {t.ai[0]} <em>{t.ai[1]}</em>
      </h3>
      <div className="rs-chat">
        <p className="rs-b me" style={{ "--k": 0 } as CSSProperties}>{chat.q}</p>
        <p className="rs-b bot" style={{ "--k": 1 } as CSSProperties}>{chat.a}</p>
        <p className="rs-b me" style={{ "--k": 2 } as CSSProperties}>{chat.u}</p>
        <p className="rs-b ok" style={{ "--k": 3 } as CSSProperties}>{chat.ok}</p>
      </div>
    </div>
  );
}

function SceneDesign({ t }: { t: T }) {
  return (
    <div className="rsc rsc-design">
      <h3 className="rs-title">
        {t.design[0]} <em>{t.design[1]}</em>
      </h3>
      <div className="rs-board">
        <div className="rs-poster">
          <Img name="m-teal" className="sk-fill" eager />
          <span>Atelier</span>
        </div>
        <div className="rs-sw">
          <i style={{ background: "#140600" }} />
          <i style={{ background: "#ffffff" }} />
          <i style={{ background: "#3b2bff" }} />
          <i style={{ background: "#ffd23f" }} />
        </div>
        <span className="rs-type">Aa</span>
      </div>
    </div>
  );
}

function SceneVideo({ t, words }: { t: T; words: string[] }) {
  return (
    <div className="rsc rsc-video">
      <h3 className="rs-title">
        {t.video[0]} <em>{t.video[1]}</em>
      </h3>
      <div className="rs-phone">
        <Img name="c-music" className="sk-fill" eager />
        <p>
          {words.slice(0, 7).map((w, i) => (
            <span key={i} style={{ "--k": i } as CSSProperties}>
              {w}
            </span>
          ))}
        </p>
      </div>
      <div className="rs-tl" aria-hidden="true">
        <i />
        <i />
        <em />
      </div>
    </div>
  );
}

function SceneEnd({ t, href }: { t: T; href: string }) {
  return (
    <div className="rsc rsc-end">
      <p className="rs-mark">
        Atajo<span>Lab</span>
      </p>
      <Link href={href} className="hs-btn">
        {t.end} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
