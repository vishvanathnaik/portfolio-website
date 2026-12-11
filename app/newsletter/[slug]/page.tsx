import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/article-page";
import { getIssue } from "@/lib/content";
import { issues, newsletter } from "@/data/writing";

export function generateStaticParams() {
  return issues.map((issue) => ({ slug: issue.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const issue = issues.find((item) => item.slug === slug);
  if (!issue) return {};
  return {
    title: `Issue ${issue.number}: ${issue.title}`,
    description: issue.excerpt,
    alternates: { canonical: `/newsletter/${issue.slug}` },
    openGraph: { type: "article", title: `${issue.title} · ${newsletter.name}`, description: issue.excerpt },
  };
}

export default async function IssuePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const result = getIssue(slug);
  if (!result) notFound();
  return (
    <ArticlePage
      piece={result.piece}
      blocks={result.blocks}
      kicker={`${newsletter.name} · Issue ${result.piece.number}`}
      back={{ label: "All issues", href: "/newsletter" }}
    />
  );
}
