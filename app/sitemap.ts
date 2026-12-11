import type { MetadataRoute } from "next";
import { essays, issues } from "@/data/writing";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://vishvanathnaik.com";
  const pages = ["", "/newsletter", "/essays", "/about", "/projects", "/resume", "/contact"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === "" || route === "/newsletter" || route === "/essays" ? "weekly" : "yearly") as "weekly" | "yearly",
    priority: route === "" ? 1 : 0.8,
  }));
  const writing = [
    ...issues.map((issue) => ({ path: `/newsletter/${issue.slug}`, date: issue.date })),
    ...essays.map((essay) => ({ path: `/essays/${essay.slug}`, date: essay.date })),
  ].map((item) => ({ url: `${baseUrl}${item.path}`, lastModified: new Date(item.date), priority: 0.9 }));
  return [...pages, ...writing];
}
