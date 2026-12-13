import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { cn, isExternalUrl } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "inverted" | "outline-inverted";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold tracking-[0.04em] uppercase whitespace-nowrap transition-[background-color,color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-volt text-on-volt hover:bg-ink hover:text-page focus-visible:outline-volt",
  secondary: "border border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-page focus-visible:outline-ink",
  ghost: "text-ink underline decoration-volt decoration-2 underline-offset-4 hover:bg-surface focus-visible:outline-ink",
  inverted: "bg-ink text-page hover:bg-volt hover:text-on-volt focus-visible:outline-ink",
  "outline-inverted": "border border-white/30 text-white hover:bg-white hover:text-black focus-visible:outline-white",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-xs",
  md: "h-12 px-6 text-xs",
  lg: "h-14 px-7 text-[0.8rem]",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md") {
  return cn(base, variants[variant], sizes[size]);
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  /** Language of the page, for the "opens in a new tab" hint on external links. */
  locale: Locale;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Icon placed after the label. External links get an arrow by default. */
  icon?: ReactNode;
}

/**
 * Link styled as a button. External URLs open in a new tab with
 * `rel="noopener noreferrer"` and a hidden hint for screen readers.
 */
export function ButtonLink({
  href,
  children,
  locale,
  variant = "primary",
  size = "md",
  className,
  icon,
}: ButtonLinkProps) {
  const classes = cn(buttonClasses(variant, size), className);

  if (isExternalUrl(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {icon ?? <ArrowUpRight aria-hidden="true" className="size-4" />}
        <span className="sr-only">{getDictionary(locale).a11y.opensInNewTab}</span>
      </a>
    );
  }

  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes}>
        {children}
        {icon}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {icon}
    </Link>
  );
}
