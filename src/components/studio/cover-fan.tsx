import type { Work } from "@/data/studio";

/** Three real project covers, fanned. Decorative: the portfolio below carries the accessible content. */
export function CoverFan({ works }: { works: Work[] }) {
  return (
    <div className="cf" aria-hidden="true">
      {works.slice(0, 3).map((w, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={w.id} src={w.cover.src} alt="" width={w.cover.width} height={w.cover.height} className="cf-img" data-n={i} loading="eager" />
      ))}
    </div>
  );
}
