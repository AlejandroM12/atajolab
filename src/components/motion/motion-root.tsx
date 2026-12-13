"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

const REVEAL = "[data-reveal],[data-lines],[data-clip]";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/**
 * One controller for every scroll effect on the site, with no animation library:
 * - reveals (fade/rise, masked headline lines, clipped images) through IntersectionObserver,
 * - scrubbed text and parallax written as CSS variables from a single rAF loop,
 * - the header tone (it follows the band underneath),
 * - a lagging volt cursor with contextual labels, for fine pointers only.
 * Pages only add data attributes, so everything stays server-rendered and visible without JS.
 */
export function MotionRoot() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const on = root.dataset.motion === "on";
    window.__motionReady = true;

    // ---- reveals ----
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          // Elements already above the fold (reload, back navigation) must not stay hidden.
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            el.classList.add("is-in");
            io.unobserve(el);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    let scrubs: HTMLElement[] = [];
    let parallax: HTMLElement[] = [];
    const collect = () => {
      scrubs = Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]"));
      parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    };
    const observeAll = (scope: ParentNode) => {
      scope.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (!el.classList.contains("is-in")) io.observe(el);
      });
    };

    if (on) observeAll(document);
    collect();

    const mo = new MutationObserver((mutations) => {
      let touched = false;
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          touched = true;
          if (on) {
            if (node.matches(REVEAL) && !node.classList.contains("is-in")) io.observe(node);
            observeAll(node);
          }
        });
      }
      if (touched) collect();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // ---- scroll loop ----
    const header = document.querySelector<HTMLElement>("[data-site-header]");
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      if (on) {
        for (const el of scrubs) {
          const r = el.getBoundingClientRect();
          if (r.bottom < -vh || r.top > vh * 1.5) continue;
          const p = clamp((vh * 0.88 - r.top) / (r.height + vh * 0.38));
          if (Math.abs(p - Number(el.dataset.p ?? -1)) > 0.003) {
            el.dataset.p = String(p);
            el.style.setProperty("--p", p.toFixed(3));
          }
        }
        for (const el of parallax) {
          const r = el.parentElement?.getBoundingClientRect() ?? el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) continue;
          const speed = Number(el.dataset.parallax) || 0.08;
          el.style.setProperty("--py", ((r.top + r.height / 2 - vh / 2) * -speed).toFixed(1));
        }
      }
      if (header) {
        const hit = document.elementsFromPoint(window.innerWidth / 2, 40).find((e) => !header.contains(e));
        const dark = !!hit?.closest(".tone-dark");
        header.classList.toggle("tone-dark", dark);
        header.classList.toggle("tone-paper", !dark);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();

    // ---- cursor ----
    const cursor = cursorRef.current;
    const label = labelRef.current;
    let cursorFrame = 0;
    const cleanups: Array<() => void> = [];
    if (on && cursor && label && matchMedia("(pointer: fine)").matches) {
      let tx = 0;
      let ty = 0;
      let x = 0;
      let y = 0;
      const tick = () => {
        x += (tx - x) * 0.2;
        y += (ty - y) * 0.2;
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        cursorFrame = requestAnimationFrame(tick);
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        if (cursor.dataset.on !== "true") {
          x = tx = e.clientX;
          y = ty = e.clientY;
          cursor.dataset.on = "true";
          cursorFrame = requestAnimationFrame(tick);
        }
        tx = e.clientX;
        ty = e.clientY;
      };
      const over = (e: PointerEvent) => {
        const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
        const text = target?.dataset.cursor ?? "";
        label.textContent = text;
        cursor.dataset.big = text ? "true" : "false";
      };
      const leave = () => {
        cursor.dataset.on = "false";
        cancelAnimationFrame(cursorFrame);
      };
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerover", over, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        window.removeEventListener("pointermove", move);
        document.removeEventListener("pointerover", over);
        document.documentElement.removeEventListener("pointerleave", leave);
      });
    }

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(cursorFrame);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div ref={cursorRef} className="cursor" aria-hidden="true" data-on="false" data-big="false">
      <span ref={labelRef} />
    </div>
  );
}
