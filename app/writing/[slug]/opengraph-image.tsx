import { ogImage, ogSize } from "@/lib/og";
import { getArticle, getArticles } from "@/lib/content";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Essay by Vishvanath Naik";

export function generateStaticParams() {
  return getArticles("en").map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug, "en");
  return ogImage({ eyebrow: article?.category ?? "Writing", title: article?.title ?? "Writing", footer: article ? `${article.readingMinutes} min read` : undefined });
}
