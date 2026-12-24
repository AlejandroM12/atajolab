"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type PointerEvent as ReactPointerEvent } from "react";
import type { PortfolioCopy, PortfolioItem } from "@/data/portfolio";

const INTERVAL = 5000;
const SETTLE = 750;
const DRAG_START = 6;
const REDUCED = "(prefers-reduced-motion: reduce)";

const noop = () => () => {};
const subscribeReduced = (cb: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", cb);
  return () => query.removeEventListener("change", cb);
};

/**
 * Looping carousel of sector cards. The strip holds the real cards between two inert copies, so
 * moving past either end is seamless: once the slide settles the position is folded back to the
 * middle copy without animation. The copies appear only after hydration; the static HTML carries
 * the four real cards. Widths and offsets are CSS (container units), so resizing needs no measuring.
 */
export function PortfolioRail({ items, copy }: { items: PortfolioItem[]; copy: PortfolioCopy }) {
  const n = items.length;
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ id: number; x: number; active: boolean } | null>(null);
  // pos counts cards from the first real one; the strip offset below accounts for the leading copy.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false);
  const [pos, setPos] = useState(0);
  const [smooth, setSmooth] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);

  const current = ((pos % n) + n) % n;
  const firstReal = mounted ? n : 0;

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(el);
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Fold the position back into the middle copy once the slide has settled.
  useEffect(() => {
    if (pos >= 0 && pos < n) return;
    const timer = window.setTimeout(
      () => {
        setSmooth(false);
        setPos((p) => ((p % n) + n) % n);
      },
      smooth ? SETTLE : 0,
    );
    return () => window.clearTimeout(timer);
  }, [pos, n, smooth]);

  const move = useCallback(
    (delta: number) => {
      setSmooth(!reduced);
      setPos((p) => p + delta);
    },
    [reduced],
  );

  const goTo = (index: number) => {
    let delta = index - current;
    if (delta > n / 2) delta -= n;
    if (delta < -n / 2) delta += n;
    if (delta !== 0) move(delta);
  };

  const playing = mounted && !reduced && !userPaused;
  const running = playing && !hovered && !focused && !dragging && inView && !tabHidden;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => move(1), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [running, current, move]);

  const stepSize = () => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return 0;
    return card.getBoundingClientRect().width + (parseFloat(getComputedStyle(el).columnGap) || 0);
  };

  const setOffset = (px: number) => track.current?.style.setProperty("--pf-drag", `${px}px`);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!mounted || (e.pointerType === "mouse" && e.button !== 0)) return;
    drag.current = { id: e.pointerId, x: e.clientX, active: false };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.active) {
      if (Math.abs(dx) < DRAG_START) return;
      d.active = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
    }
    setOffset(dx);
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.active) return;
    const dx = cancelled ? 0 : e.clientX - d.x;
    const step = stepSize();
    setDragging(false);
    setOffset(0);
    if (step && Math.abs(dx) > Math.min(step * 0.2, 80)) move(dx < 0 ? 1 : -1);
    else setSmooth(!reduced);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") move(1);
    else if (e.key === "ArrowLeft") move(-1);
    else return;
    e.preventDefault();
  };

  const strip = mounted ? [...items, ...items, ...items] : items;
  const dotLabel = (i: number) => copy.dot.replace("{n}", String(i + 1)).replace("{total}", String(n));

  return (
    <div
      ref={wrap}
      className="pf-rail-wrap"
      role="region"
      aria-roledescription="carousel"
      aria-label={copy.railLabel}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      <div
        className="pf-viewport"
        data-dragging={dragging || undefined}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => endDrag(e, false)}
        onPointerCancel={(e) => endDrag(e, true)}
        onDragStart={(e) => e.preventDefault()}
      >
        <ul
          ref={track}
          className="pf-rail"
          style={{ "--pf-pos": pos + firstReal } as React.CSSProperties}
          data-smooth={(smooth && !dragging) || undefined}
        >
          {strip.map((item, k) => {
            const i = k % n;
            const real = k >= firstReal && k < firstReal + n;
            return (
              <li key={`${item.id}-${k}`} className="pf-card" data-copy={real ? undefined : ""} aria-hidden={real ? undefined : true} inert={!real}>
                <div className="pf-shot">
                  <Image
                    src={item.image.src}
                    alt={real ? item.alt : ""}
                    width={item.image.width}
                    height={item.image.height}
                    sizes="(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 84vw"
                    loading={real && i === 0 ? "eager" : "lazy"}
                    draggable={false}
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
            );
          })}
        </ul>
      </div>
      <div className="pf-controls">
        <span aria-hidden="true" />
        <div className="pf-dots">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className="pf-dot"
              aria-label={dotLabel(i)}
              aria-current={i === current ? "true" : undefined}
              onClick={() => goTo(i)}
            >
              <span />
            </button>
          ))}
        </div>
        {mounted && !reduced ? (
          <button
            type="button"
            className="pf-pause"
            aria-label={userPaused ? copy.play : copy.pause}
            aria-pressed={userPaused}
            onClick={() => setUserPaused((v) => !v)}
          >
            {userPaused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
          </button>
        ) : (
          <span aria-hidden="true" />
        )}
      </div>
    </div>
  );
}
