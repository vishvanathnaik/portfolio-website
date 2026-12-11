import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView, articleMetadata } from "@/components/article-view";
import { getArticle, getArticles } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

/* German routes exist only for articles that have a German file. No empty translations. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles("de").map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug, "de");
  return article ? articleMetadata(article) : {};
}

export default async function GermanArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug, "de");
  if (!article) notFound();
  return <ArticleView article={article} />;
}
