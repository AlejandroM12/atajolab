"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  email: string;
  areas: { id: string; label: string; brief: string }[];
  labels: {
    area: string;
    name: string;
    email: string;
    message: string;
    placeholder: string;
    send: string;
    hint: string;
    copy: string;
    copied: string;
    required: string;
    subjectPrefix: string;
    greeting: string;
    replyTo: string;
  };
}

/**
 * Contact form for a static site: there is no backend, so submitting opens the visitor's own
 * email app with the message composed (nothing is sent or stored by us). The topic can arrive
 * pre-selected from any service or project via `?area=`.
 */
export function ContactForm({ email, areas, labels }: ContactFormProps) {
  const params = useSearchParams();
  const requestedBrief = params.get("brief") ?? "";
  const requested = params.get("area");
  const initial = areas.find((a) => a.id === requested)?.id ?? areas[0]?.id ?? "";
  const [area, setArea] = useState(initial);
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState(requestedBrief);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const touchedMessage = useRef(!!requestedBrief);

  // Pre-fill the brief for the chosen topic until the visitor writes their own text.
  useEffect(() => {
    if (touchedMessage.current) return;
    const brief = areas.find((a) => a.id === area)?.brief ?? "";
    setMessage(brief);
  }, [area, areas]);

  const areaLabel = areas.find((a) => a.id === area)?.label ?? "";
  const composed = () => ({
    subject: `${labels.subjectPrefix} ${areaLabel}`,
    body: `${labels.greeting} ${name}.\n\n${message}\n\n${labels.replyTo} ${from}`,
  });

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(from.trim())) {
      setError(true);
      return;
    }
    setError(false);
    const { subject, body } = composed();
    // A real anchor click: same effect as navigating, and easy to observe in tests.
    const link = document.createElement("a");
    link.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  async function copyBody() {
    const { subject, body } = composed();
    try {
      await navigator.clipboard.writeText(`${email}\n${subject}\n\n${body}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const field =
    "w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-lg text-ink placeholder:text-muted focus:border-volt focus:outline-none focus-visible:outline-none";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-10">
      <fieldset>
        <legend className="label mb-4 text-muted">/ {labels.area}</legend>
        <div className="flex flex-wrap gap-2">
          {areas.map((option) => {
            const active = option.id === area;
            return (
              <label
                key={option.id}
                className={cn(
                  "label cursor-pointer border px-3.5 py-2 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-volt",
                  active ? "border-volt bg-volt text-on-volt" : "border-line-strong hover:border-ink",
                )}
              >
                <input
                  type="radio"
                  name="area"
                  value={option.id}
                  checked={active}
                  onChange={() => setArea(option.id)}
                  className="sr-only"
                />
                {option.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-10 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="label text-muted">
            / {labels.name}
          </label>
          <input
            id="cf-name"
            name="name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={error && !name.trim()}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="cf-email" className="label text-muted">
            / {labels.email}
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            aria-invalid={error && !/^\S+@\S+\.\S+$/.test(from.trim())}
            className={field}
          />
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className="label text-muted">
          / {labels.message}
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          value={message}
          placeholder={labels.placeholder}
          onChange={(e) => {
            touchedMessage.current = true;
            setMessage(e.target.value);
          }}
          className={cn(field, "resize-y")}
        />
      </div>

      <p role="alert" className={cn("label text-[#ff7a6b]", !error && "sr-only")}>
        {error ? labels.required : ""}
      </p>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex h-14 items-center justify-center bg-volt px-8 font-semibold text-[0.8rem] font-medium tracking-[0.04em] text-on-volt uppercase transition-colors hover:bg-ink hover:text-page focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
        >
          {labels.send} →
        </button>
        <button type="button" onClick={copyBody} className="link-cta w-fit" aria-live="polite">
          {copied ? labels.copied : labels.copy}
        </button>
      </div>
      <p className="label text-muted normal-case tracking-normal">{labels.hint}</p>
    </form>
  );
}
