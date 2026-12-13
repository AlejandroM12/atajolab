import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pagePath } from "@/i18n/routes";
import Link from "next/link";
import { site } from "@/data/site";

interface CtaBannerProps {
  locale: Locale;
  title?: string;
  description?: string;
}

/** Closing call to action used at the end of pages: a dark band with a huge headline. */
export function CtaBanner({ locale, title, description }: CtaBannerProps) {
  const t = getDictionary(locale).ctaBanner;
  return (
    <section aria-labelledby="cta-banner-title" className="sheet relative overflow-hidden bg-[#ff5a1f] py-24 text-[#140600] sm:py-32">
      <div className="wrap">
        <h2 id="cta-banner-title" className="t-xl max-w-[14ch]" data-reveal="">
          {title ?? t.title}
        </h2>
        <p className="mt-8 max-w-xl text-lg leading-relaxed" data-reveal="" style={{ "--d": 100 } as React.CSSProperties}>
          {description ?? t.description}
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center" data-reveal="" style={{ "--d": 200 } as React.CSSProperties}>
          <Link
            href={pagePath("contact", locale)}
            className="inline-flex h-14 items-center rounded-full bg-[#0e0e10] px-8 text-[0.8rem] font-semibold tracking-[0.06em] text-[#efeae0] uppercase transition-transform hover:-translate-y-0.5"
          >
            {t.primary} →
          </Link>
          <a href={`mailto:${site.email}`} className="link-cta w-fit normal-case" style={{ backgroundImage: "linear-gradient(currentColor,currentColor)" }}>
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
