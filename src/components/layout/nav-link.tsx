"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn, stripTrailingSlash } from "@/lib/utils";

/** Header link that marks the current section for assistive tech and shows it with an underline. */
export function NavLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const pathname = usePathname() ?? "";
  const current = stripTrailingSlash(pathname) === stripTrailingSlash(href) || pathname.startsWith(href);
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={cn(
        "label relative py-2 transition-opacity hover:opacity-60 aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:bottom-0 aria-[current=page]:after:h-[2px] aria-[current=page]:after:bg-volt",
        className,
      )}
    >
      {children}
    </Link>
  );
}
