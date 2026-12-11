import type { MetadataRoute } from "next";
import { articlePath } from "@/components/article-view";
import { absoluteUrl, categorySlug } from "@/data/site";
import { getArticles, getIssues, getLab, getNotes, getTranslation, getWork } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/work", "/writing", "/field-notes", "/systems-lab", "/reading", "/about", "/newsletter", "/now", "/resume", "/contact", "/services"].map(
    (route) => ({ url: absoluteUrl(route), changeFrequency: "weekly" as const, priority: route === "/" ? 1 : 0.7 }),
  );

  const articles = [...getArticles("en"), ...getArticles("de")].map((a) => {
    const translation = getTranslation(a);
    return {
      url: absoluteUrl(articlePath(a)),
      lastModified: a.updated ?? a.date,
      priority: 0.8,
      alternates: translation ? { languages: { [a.lang]: absoluteUrl(articlePath(a)), [translation.lang]: absoluteUrl(articlePath(translation)) } } : undefined,
    };
  });

  const categories = Array.from(new Set(getArticles("en").map((a) => a.category))).map((c) => ({
    url: absoluteUrl(`/writing/category/${categorySlug(c)}`),
    priority: 0.5,
  }));

  return [
    ...staticRoutes,
    ...articles,
    ...categories,
    ...getWork().map((w) => ({ url: absoluteUrl(`/work/${w.slug}`), lastModified: w.updated ?? w.date, priority: 0.8 })),
    ...getNotes().map((n) => ({ url: absoluteUrl(`/field-notes/${n.slug}`), ...(n.date ? { lastModified: n.updated ?? n.date } : {}), priority: 0.5 })),
    ...getLab().map((l) => ({ url: absoluteUrl(`/systems-lab/${l.slug}`), priority: 0.6 })),
    ...getIssues().map((i) => ({ url: absoluteUrl(`/newsletter/${i.slug}`), lastModified: i.date, priority: 0.5 })),
  ];
}
