import type { Metadata } from "next";
import { site } from "@/app/data/site";

interface PageMetadataInput {
  /** Page title without the site suffix; the root layout adds it. */
  title: string;
  description: string;
  /** Route path used for the canonical URL and `og:url`, e.g. `/projects`. */
  path: string;
}

/**
 * Per-page metadata with a canonical URL and Open Graph/Twitter tags.
 * `metadataBase` in the root layout resolves the relative paths.
 */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${site.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: fullTitle,
      description,
      siteName: site.name,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
