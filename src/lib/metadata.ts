import type { Metadata } from "next";
import { ROUTES, SITE_NAME, SITE_TITLE } from "./site";

// Nested openGraph/twitter objects replace the root layout's rather than
// merging, so the share image has to be restated here.
const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: SITE_TITLE,
};

/**
 * Per-page metadata. The pages themselves are client components, so their
 * metadata is exported from a sibling layout.tsx that calls this helper.
 */
export function routeMetadata(route: keyof typeof ROUTES): Metadata {
  const { path, title, description } = ROUTES[route];
  const fullTitle = `${title} - ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
  };
}
