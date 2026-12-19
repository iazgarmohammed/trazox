import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // On Vercel, only the production deployment should be crawled.
  const vercelEnv = process.env.VERCEL_ENV;
  if (vercelEnv !== undefined && vercelEnv !== "production") {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  // /search is kept out of the index with a noindex tag, not with robots.txt,
  // because a robots block would stop search engines from reading that tag.
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}