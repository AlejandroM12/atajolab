"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

interface BriefStartProps {
  contactHref: string;
  label: string;
  placeholder: string;
  hint: string;
  cta: string;
  options: { id: string; label: string }[];
}

/** Free text first. Service chips are optional hints, so nobody has to learn our categories. */
export function BriefStart({ contactHref, label, placeholder, hint, cta, options }: BriefStartProps) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [picked, setPicked] = useState<string[]>([]);

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const tags = options.filter((o) => picked.includes(o.id)).map((o) => o.label);
    const brief = [text.trim(), tags.length ? `(${tags.join(", ")})` : ""].filter(Boolean).join(" ");
    const area = picked[0] ?? "";
    router.push(`${contactHref}?${area ? `area=${area}&` : ""}brief=${encodeURIComponent(brief)}`);
  }

  return (
    <form onSubmit={onSubmit} className="grid max-w-3xl gap-8">
      <div>
        <label htmlFor="brief-free" className="label mb-3 block">
          {label}
        </label>
        <textarea id="brief-free" className="bf-area" rows={3} value={text} placeholder={placeholder} onChange={(e) => setText(e.target.value)} />
      </div>
      <fieldset>
        <legend className="mb-3 text-base">{hint}</legend>
        <div className="flex flex-wrap gap-2">
          {options.map((o) => (
            <button key={o.id} type="button" className="bf-chip" aria-pressed={picked.includes(o.id)} onClick={() => toggle(o.id)}>
              {o.label}
            </button>
          ))}
        </div>
      </fieldset>
      <button type="submit" className="inline-flex h-14 w-fit items-center rounded-full bg-[#0e0e10] px-8 text-[0.8rem] font-semibold tracking-[0.06em] text-[#efeae0] uppercase transition-transform hover:-translate-y-0.5">
        {cta} →
      </button>
    </form>
  );
}
