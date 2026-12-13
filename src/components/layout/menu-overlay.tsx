"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { NavItem } from "@/types/content";
import { isExternalUrl } from "@/lib/utils";

export interface MenuItem {
  label: string;
  href: string;
  description: string;
  number: string;
}

interface MenuOverlayProps {
  items: MenuItem[];
  secondary: NavItem[];
  socials: NavItem[];
  email: string;
  language: ReactNode;
  labels: { open: string; close: string; dialog: string; more: string; newTab: string };
}

/**
 * Full-screen menu. A dark panel opens from the top; links rise in one by one.
 * Focus moves inside while open (Tab is trapped), Escape and route changes close it,
 * and the page behind does not scroll.
 */
export function MenuOverlay({ items, secondary, socials, email, language, labels }: MenuOverlayProps) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href],button:not([disabled])") ?? []);
    focusables()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
      if (event.key === "Tab") {
        const list = focusables();
        if (list.length === 0) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="link-cta"
      >
        {labels.open}
      </button>

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={labels.dialog}
        aria-hidden={!open}
        inert={!open}
        data-open={open}
        className="tone-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-page text-ink [clip-path:inset(0_0_100%_0)] transition-[clip-path] duration-700 ease-[var(--ease-in-out-quart)] data-[open=true]:[clip-path:inset(0_0_0_0)]"
      >
        <div className="wrap flex h-[var(--header-h)] shrink-0 items-center justify-end">
          <button type="button" onClick={close} className="link-cta">
            {labels.close} <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav className="wrap flex flex-1 flex-col justify-center py-6">
          <ul className="space-y-1 sm:space-y-2">
            {items.map((item, index) => (
              <li key={item.href} className="overflow-hidden">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline gap-4 py-1 sm:gap-8"
                  style={{ transitionDelay: open ? `${280 + index * 70}ms` : "0ms" }}
                  data-cursor=""
                >
                  <span className="label w-8 shrink-0 text-muted">({item.number})</span>
                  <span
                    className={`t-xl block transition-[transform,opacity] duration-[900ms] ease-[var(--ease-out-expo)] group-hover:translate-x-3 group-hover:text-volt ${
                      open ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                    }`}
                    style={{ transitionDelay: open ? `${280 + index * 70}ms` : "0ms" }}
                  >
                    {item.label}
                  </span>
                  <span className="label hidden text-muted lg:inline">{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="wrap flex flex-col gap-6 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-3">
            <a href={`mailto:${email}`} className="link-cta w-fit">
              {email}
            </a>
            <ul className="label flex flex-wrap gap-x-5 gap-y-2 text-muted">
              <li>({labels.more})</li>
              {secondary.map((link) => (
                <li key={link.href}>
                  {isExternalUrl(link.href) ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                      {link.label}
                      <span className="sr-only">{labels.newTab}</span>
                    </a>
                  ) : (
                    <Link href={link.href} onClick={() => setOpen(false)} className="hover:text-ink">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
              {socials.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                    {link.label}
                    <span className="sr-only">{labels.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>{language}</div>
        </div>
      </div>
    </>
  );
}
