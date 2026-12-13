"use client";

import { useEffect, useState } from "react";
import type { HomeCopy } from "@/data/home-copy";
import { ServicePreview } from "./service-previews";

const ids = ["web", "software", "ia", "diseno", "video", "productos", "auditoria"];

/** A stage showing one live piece of a service; with several ids it rotates through them. */
export function PreviewStage({ copy, only }: { copy: HomeCopy; only?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (only) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % ids.length), 4800);
    return () => window.clearInterval(id);
  }, [only]);
  const id = only ?? ids[i];
  return (
    <div className="hs-stage" aria-hidden="true">
      <ServicePreview key={id} id={id} copy={copy} />
      <span className="hs-tag label">{copy.conceptTag}</span>
    </div>
  );
}
