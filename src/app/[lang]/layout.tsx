import { ViewTransition } from "react";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { htmlLang, isLocale, ogLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/data/site";
import { ogImage } from "@/lib/metadata";
import { fontVariables } from "@/lib/fonts";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MotionRoot } from "@/components/motion/motion-root";
import { MotionScript } from "@/components/motion/motion-script";
import "../globals.css";
import "../stage.css";

// Only the languages listed by each page's generateStaticParams exist.
export const dynamicParams = false;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.defaultTitle, template: "%s | AtajoLab" },
    description: t.meta.siteDescription,
    applicationName: site.name,
    openGraph: { type: "website", locale: ogLocale[lang], siteName: site.name, images: [ogImage(lang)] },
    twitter: { card: "summary_large_image" },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#efeae0",
};

/** Root layout for every localized page. `<html lang>` follows the URL language. */
export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    // The motion script sets data attributes on <html> before hydration, hence suppressHydrationWarning.
    <html lang={htmlLang[lang]} className={`${fontVariables} h-full antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <MotionScript />
        <noscript>
          <style>{`html[data-motion="on"] [data-reveal],html[data-motion="on"] [data-lines] .line-mask>span,html[data-motion="on"] [data-clip]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col overflow-x-clip">
        <a
          href="#contenido"
          className="sr-only z-[70] bg-volt px-4 py-2 font-semibold text-on-volt focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t.a11y.skipToContent}
        </a>
        <SiteHeader locale={lang} />
        <main id="contenido" tabIndex={-1} className="flex-1 focus:outline-none">
          <ViewTransition>{children}</ViewTransition>
        </main>
        <SiteFooter locale={lang} />
        <MotionRoot />
      </body>
    </html>
  );
}
