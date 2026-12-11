import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/article-page";
import { getEssay } from "@/lib/content";
import { essays } from "@/data/writing";

export function generateStaticParams() {
  return essays.map((essay) => ({ slug: essay.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const essay = essays.find((item) => item.slug === slug);
  if (!essay) return {};
  return {
    title: essay.title,
    description: essay.excerpt,
    alternates: { canonical: `/essays/${essay.slug}` },
    openGraph: { type: "article", title: essay.title, description: essay.excerpt },
  };
}

export default async function EssayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const result = getEssay(slug);
  if (!result) notFound();
  return <ArticlePage piece={result.piece} blocks={result.blocks} kicker="Essay" back={{ label: "All essays", href: "/essays" }} />;
}
