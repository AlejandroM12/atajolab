import { StudioView, studioMetadata } from "@/views/studio";

// Only exists in Spanish; the other language uses its own slug.
const locale = "es";

export function generateStaticParams() {
  return [{ lang: locale }];
}

export const metadata = studioMetadata(locale);

export default function Page() {
  return <StudioView locale={locale} />;
}
