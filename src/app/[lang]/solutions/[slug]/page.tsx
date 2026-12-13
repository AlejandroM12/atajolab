import { AreaDetailView, areaMetadata, areaStaticParams } from "@/views/area-detail";

// Only exists in English; the other language uses its own slug.
const locale = "en";

export function generateStaticParams() {
  return areaStaticParams(locale);
}

export async function generateMetadata({ params }: PageProps<"/[lang]/solutions/[slug]">) {
  const { slug } = await params;
  return areaMetadata(slug, locale);
}

export default async function Page({ params }: PageProps<"/[lang]/solutions/[slug]">) {
  const { slug } = await params;
  return <AreaDetailView slug={slug} locale={locale} />;
}
