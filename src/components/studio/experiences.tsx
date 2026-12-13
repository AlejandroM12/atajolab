"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { HomeCopy } from "@/data/home-copy";

const panelArt = [
  "radial-gradient(ellipse at 30% 20%, #f3c9a1, transparent 55%), linear-gradient(170deg, #c8704a, #4a1f12)",
  "radial-gradient(ellipse at 70% 15%, #cfe0e8, transparent 50%), linear-gradient(170deg, #5f7f92, #14232c)",
  "radial-gradient(ellipse at 30% 25%, #d9ecb4, transparent 50%), linear-gradient(170deg, #6b8f4e, #1c2d14)",
  "radial-gradient(ellipse at 75% 20%, #ffe29a, transparent 50%), linear-gradient(170deg, #c9972e, #2e1f06)",
];

/** Three conceptual pieces with three different kinds of interaction. Never presented as client work. */
export function Experiences({ copy, contactHref }: { copy: HomeCopy; contactHref: string }) {
  return (
    <ul className="xp-rail">
      <li className="xp-card bg-[#14120c] text-[#efeae0]">
        <Expanding copy={copy} />
      </li>
      <li className="xp-card bg-[#ff5a1f] text-[#140600]">
        <Quote copy={copy} contactHref={contactHref} />
      </li>
      <li className="xp-card bg-[#3b2bff] text-white">
        <Automation copy={copy} />
      </li>
    </ul>
  );
}

function Expanding({ copy }: { copy: HomeCopy }) {
  const [open, setOpen] = useState(0);
  const e = copy.exp;
  return (
    <>
      <header>
        <p className="label mb-3 opacity-85">{e.archFor}</p>
        <h3 className="font-display text-[1.9rem] leading-none tracking-[-0.035em]">{e.archTitle}</h3>
        <p className="mt-2 text-sm opacity-85">{e.archText}</p>
      </header>
      <div className="xp-panels">
        {e.archItems.map((name, i) => (
          <button key={name} type="button" className="xp-panel" aria-expanded={i === open} onClick={() => setOpen(i)} onMouseEnter={() => setOpen(i)} style={{ background: panelArt[i] }}>
            <span>{name}</span>
          </button>
        ))}
      </div>
      <p className="xp-benefit">{e.archBenefit}</p>
    </>
  );
}

function Quote({ copy, contactHref }: { copy: HomeCopy; contactHref: string }) {
  const e = copy.exp;
  const [on, setOn] = useState<number[]>([0]);
  const toggle = (i: number) => setOn((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]));
  const brief = on.map((i) => e.quoteOptions[i]).join(", ");
  return (
    <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
      <header>
        <p className="label mb-3 opacity-85">{e.quoteFor}</p>
        <h3 className="font-display text-[1.9rem] leading-none tracking-[-0.035em]">{e.quoteTitle}</h3>
        <p className="mt-2 text-sm opacity-80">{e.quoteText}</p>
      </header>
      <div className="flex flex-wrap gap-2" role="group" aria-label={e.quoteTitle}>
        {e.quoteOptions.map((o, i) => (
          <button key={o} type="button" aria-pressed={on.includes(i)} onClick={() => toggle(i)} className="bf-chip">
            {o}
          </button>
        ))}
      </div>
      <div className="mt-auto border-t border-current pt-4">
        <p className="label mb-2">{e.quoteSummary}</p>
        <p className="min-h-[3.6rem] font-display text-xl leading-tight tracking-[-0.02em]" aria-live="polite">
          {on.length ? brief : e.quoteEmpty}
        </p>
        {on.length > 0 && (
          <Link href={`${contactHref}?brief=${encodeURIComponent(brief)}`} className="link-cta mt-4 w-fit">
            {e.quoteSend} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
      <p className="xp-benefit">{e.quoteBenefit}</p>
    </div>
  );
}

function Automation({ copy }: { copy: HomeCopy }) {
  const e = copy.exp;
  const [step, setStep] = useState(-1);
  const timer = useRef<number | null>(null);
  const run = () => {
    if (timer.current) window.clearInterval(timer.current);
    setStep(0);
    let n = 0;
    timer.current = window.setInterval(() => {
      n += 1;
      setStep(n);
      if (n >= e.autoSteps.length && timer.current) window.clearInterval(timer.current);
    }, 900);
  };
  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); }, []);
  return (
    <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
      <header>
        <p className="label mb-3 opacity-85">{e.autoFor}</p>
        <h3 className="font-display text-[1.9rem] leading-none tracking-[-0.035em]">{e.autoTitle}</h3>
        <p className="mt-2 text-sm opacity-80">{e.autoText}</p>
      </header>
      <ol className="grid gap-3">
        {e.autoSteps.map((s, i) => (
          <li key={s} className="flex items-center gap-3 border-b border-white/30 pb-3 transition-opacity duration-500" style={{ opacity: step >= i ? 1 : 0.82 }}>
            <span className={`grid size-7 shrink-0 place-items-center rounded-full border border-white text-sm transition-colors ${step > i ? "bg-white text-[#3b2bff]" : ""}`}>{step > i ? "✓" : i + 1}</span>
            <span className="text-[1.05rem] leading-tight">{s}</span>
          </li>
        ))}
      </ol>
      <div className="mt-auto flex items-center justify-between gap-4">
        <p className="min-h-5 text-sm" aria-live="polite">
          {step >= e.autoSteps.length ? e.autoDone : ""}
        </p>
        <button type="button" onClick={run} className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#3b2bff] transition-transform hover:-translate-y-0.5">
          {e.autoRun}
        </button>
      </div>
      <p className="xp-benefit">{e.autoBenefit}</p>
    </div>
  );
}
