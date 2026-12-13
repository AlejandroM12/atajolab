import Link from "next/link";
import type { Metadata } from "next";

// LegalAI is no longer part of the public site. The old URL sends people to the portfolio.
const locale = "en";
const target = "/en/projects/";
const label = "See projects";

export function generateStaticParams() {
  return [{ lang: locale }];
}

export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function Page() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <p className="wrap pt-40 pb-40">
        <Link href={target} className="link-cta">
          {label} →
        </Link>
      </p>
    </>
  );
}
