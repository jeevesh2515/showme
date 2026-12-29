import type { MetadataRoute } from "next";

const SITE = "https://showme-web-delta.vercel.app";

// Public pages only: shared guides (/g) are noindex and the OCR bench is a dev page.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/app", "/eval"].map((path) => ({ url: `${SITE}${path}` }));
}
