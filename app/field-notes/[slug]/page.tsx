import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb, GrowthBadge, JsonLd, Prose } from "@/components/ui";
import { absoluteUrl, site } from "@/data/site";
import { formatDate, getNote, getNotes } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getNotes().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  return { title: note.title, description: note.excerpt, alternates: { canonical: `/field-notes/${slug}` } };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();
  const html = await renderMarkdown(note.body);
  const all = getNotes();
  const related = [
    ...note.related.map((s) => all.find((n) => n.slug === s)),
    ...all.filter((n) => n.slug !== note.slug && n.topics.some((t) => note.topics.includes(t))),
  ]
    .filter((n, i, arr) => n && n.slug !== note.slug && arr.findIndex((m) => m?.slug === n.slug) === i)
    .slice(0, 3);

  return (
    <article className="container-shell pt-12 md:pt-16">
      <Breadcrumb items={[{ label: "Field notes", href: "/field-notes" }, { label: note.type }]} />
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
        <GrowthBadge stage={note.growth} />
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">{note.topics.join(" · ")}</span>
        {(note.updated || note.date) && (
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">
            {note.updated ? `Tended ${formatDate(note.updated)}` : `Planted ${formatDate(note.date)}`}
          </span>
        )}
      </div>
      <h1 className="font-display mt-6 max-w-3xl text-balance text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.08]">{note.title}</h1>
      <div className="mt-10 border-t border-ink pt-8">
        <Prose html={html} />
      </div>
      {related.length > 0 && (
        <aside className="mt-16 max-w-2xl border-t border-line pt-6">
          <p className="eyebrow text-muted">Connected notes</p>
          <ul className="mt-3 space-y-2">
            {related.map((r) => (
              <li key={r!.slug}>
                <Link href={`/field-notes/${r!.slug}`} className="font-display text-xl hover:text-forest">
                  {r!.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: note.title,
          description: note.excerpt,
          url: absoluteUrl(`/field-notes/${note.slug}`),
          author: { "@id": `${site.url}/#person` },
          ...(note.date ? { datePublished: note.date } : {}),
          keywords: note.topics.join(", "),
        }}
      />
    </article>
  );
}
