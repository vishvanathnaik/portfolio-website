import type { MetadataRoute } from "next";
import { absoluteUrl, site } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  // Preview deployments should not be indexed.
  const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true;
  return {
    rules: isProduction ? { userAgent: "*", allow: "/", disallow: ["/api/", "/newsletter/confirm"] } : { userAgent: "*", disallow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: site.url,
  };
}
