import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articlePath } from "@/components/article-view";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { Breadcrumb, GrowthBadge, Prose } from "@/components/ui";
import { formatDate, getArticles, getIssue, getIssues, getNotes } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getIssues().map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const issue = getIssue(slug);
  if (!issue) return {};
  return { title: `No. ${issue.issue}: ${issue.title} — Newsletter`, description: issue.intro, alternates: { canonical: `/newsletter/${slug}` } };
}

export default async function IssuePage({ params }: Props) {
  const { slug } = await params;
  const issue = getIssue(slug);
  if (!issue) notFound();
  const html = await renderMarkdown(issue.body);
  const articles = [...getArticles("en"), ...getArticles("de")];
  const features = issue.features.map((s) => articles.find((a) => a.slug === s && a.lang === issue.lang) ?? articles.find((a) => a.slug === s)).filter(Boolean);
  const notes = issue.notes.map((s) => getNotes().find((n) => n.slug === s)).filter(Boolean);

  return (
    <article lang={issue.lang} className="container-shell pt-12 md:pt-16">
      <Breadcrumb items={[{ label: "Newsletter", href: "/newsletter" }, { label: `No. ${String(issue.issue).padStart(3, "0")}` }]} />
      <p className="mt-8 font-mono text-xs uppercase tracking-[0.08em] text-muted">{formatDate(issue.date, issue.lang)}</p>
      <h1 className="font-display mt-3 max-w-3xl text-balance text-[clamp(2.3rem,5vw,4rem)] leading-[1.05]">{issue.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{issue.intro}</p>
      <div className="mt-10 border-t border-ink pt-8">
        <Prose html={html} lang={issue.lang} />
      </div>

      {features.length > 0 && (
        <section className="mt-14" aria-labelledby="features">
          <h2 id="features" className="eyebrow border-t border-ink pt-5 text-forest">In this issue</h2>
          <ul>
            {features.map((a) => (
              <li key={a!.slug} className="border-b border-line py-6">
                <Link href={articlePath(a!)} className="group block max-w-2xl">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-forest">
                    {a!.category} · {a!.readingMinutes} min
                  </p>
                  <p className="font-display mt-2 text-2xl leading-snug group-hover:text-forest">{a!.title}</p>
                  <p className="mt-2 leading-7 text-muted">{a!.subtitle ?? a!.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {notes.length > 0 && (
        <section className="mt-14" aria-labelledby="notes">
          <h2 id="notes" className="eyebrow border-t border-ink pt-5 text-forest">From the garden</h2>
          <ul>
            {notes.map((n) => (
              <li key={n!.slug} className="border-b border-line py-5">
                <Link href={`/field-notes/${n!.slug}`} className="group block max-w-2xl">
                  <GrowthBadge stage={n!.growth} />
                  <p className="font-display mt-2 text-xl group-hover:text-forest">{n!.title}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-16 grid gap-8 bg-paper-deep p-6 md:grid-cols-[1fr_1.2fr] md:p-10" aria-label="Subscribe">
        <p className="font-display text-2xl leading-snug">Get the next issue in your inbox.</p>
        <NewsletterSignup source={`issue:${issue.slug}`} />
      </section>
    </article>
  );
}
