import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { CaseFigure } from "@/components/case-figures";
import { Breadcrumb, EvidenceBoundary, JsonLd, MetricGrid, MetricList, Prose, TagList } from "@/components/ui";
import { absoluteUrl, site } from "@/data/site";
import { getWork, getWorkItem } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getWork().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getWorkItem(slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: `/work/${item.slug}` },
    openGraph: { type: "article", title: item.title, description: item.summary, url: absoluteUrl(`/work/${item.slug}`) },
  };
}

/** Case studies with their own interactive figure in components/case-figures.tsx. */
const figureSlugs = ["rupeek-branch-expansion", "wolt-peak-hour-picking", "last-mile-delivery", "guyana-economic-transformation"];

function fileExists(href: string) {
  return fs.existsSync(path.join(process.cwd(), "public", href));
}

export default async function WorkItemPage({ params }: Props) {
  const { slug } = await params;
  const item = getWorkItem(slug);
  if (!item) notFound();

  const hasFigure = figureSlugs.includes(item.slug);
  // With a single figure the side column has room for the evidence note.
  const evidenceBesideFigure = hasFigure && item.metrics.length < 2 && Boolean(item.evidence);
  const figuresTitle = item.metrics.some((m) => m.before || m.after) ? "Key figures" : item.kind === "Model" ? "The scope" : "The context";
  const html = await renderMarkdown(item.body);
  const files = item.files.filter((f) => fileExists(f.href));
  const all = getWork();
  const index = all.findIndex((w) => w.slug === item.slug);
  const next = all[(index + 1) % all.length];
  const related = item.related.map((s) => all.find((w) => w.slug === s)).filter((w) => w && w.slug !== item.slug && w.slug !== next?.slug);

  return (
    <article>
      <header className="container-shell pb-12 pt-12 md:pt-16">
        <Breadcrumb items={[{ label: "Work", href: "/work" }, { label: item.kind }]} />
        <h1 className="font-display mt-8 max-w-4xl text-balance text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.05]">{item.title}</h1>
        <p className="text-pretty mt-6 max-w-2xl text-lg leading-8 text-muted md:text-xl md:leading-9">{item.summary}</p>
        <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-5 text-sm lg:grid-cols-4">
          {[
            ["Type", item.kind],
            ["Organisation", item.organisation],
            ["Role", item.role],
            ["When", item.period ?? item.year],
          ]
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div key={k}>
                <dt className="text-muted">{k}</dt>
                <dd className="mt-1.5 text-[0.85rem] text-ink">{v}</dd>
              </div>
            ))}
        </dl>
      </header>

      {hasFigure ? (
        <section className="container-shell grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-16" aria-label="Model and key figures">
          <CaseFigure slug={item.slug} />
          <div>
            <h2 className="font-display mb-5 text-2xl leading-snug">{figuresTitle}</h2>
            <MetricList metrics={item.metrics} />
            {evidenceBesideFigure && (
              <div className="mt-6">
                <EvidenceBoundary>{item.evidence}</EvidenceBoundary>
              </div>
            )}
          </div>
        </section>
      ) : (
        item.metrics.length > 0 && (
          <section className="container-shell" aria-labelledby="figures">
            <h2 id="figures" className="font-display mb-5 text-2xl leading-snug">{figuresTitle}</h2>
            <MetricGrid metrics={item.metrics} />
          </section>
        )
      )}

      <div className="container-shell mt-16 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-20">
        <div>
          {item.decision && (
            <div className="mb-10 max-w-2xl">
              <p className="eyebrow text-forest">The decision</p>
              <p className="font-display mt-3 text-2xl leading-snug md:text-[1.4rem]">{item.decision}</p>
            </div>
          )}
          <Prose html={html} />
        </div>

        <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
          {item.evidence && !evidenceBesideFigure && <EvidenceBoundary>{item.evidence}</EvidenceBoundary>}
          {item.tools.length > 0 && (
            <div>
              <p className="eyebrow text-muted">Tools & methods</p>
              <div className="mt-3">
                <TagList tags={item.tools} label="Tools and methods" />
              </div>
            </div>
          )}
          <div>
            <p className="eyebrow text-muted">Domains</p>
            <div className="mt-3">
              <TagList tags={item.domains} label="Domains" />
            </div>
          </div>
          {files.length > 0 && (
            <div>
              <p className="eyebrow text-muted">Project files</p>
              <ul className="mt-3 border-t border-line">
                {files.map((file) => (
                  <li key={file.href} className="border-b border-line">
                    <a href={file.href} download className="flex min-h-12 items-center justify-between gap-3 text-sm hover:text-forest">
                      <span>{file.label}</span>
                      <span className="flex items-center gap-1.5 text-sm text-muted">
                        {file.format} <ArrowUpRight />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {item.files.length > 0 && files.length === 0 && (
            <p className="text-sm leading-6 text-muted">
              Project files available on request. <Link href="/contact" className="underline-link">Get in touch</Link>.
            </p>
          )}
        </aside>
      </div>

      <footer className="container-shell mt-20 grid gap-10 border-t border-line pt-8 md:grid-cols-2">
        {related.length > 0 ? (
          <div>
            <p className="eyebrow text-muted">Related</p>
            <ul className="mt-3">
              {related.map((r) => (
                <li key={r!.slug}>
                  <Link href={`/work/${r!.slug}`} className="font-display text-xl hover:text-forest">
                    {r!.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div />
        )}
        {next && next.slug !== item.slug && (
          <Link href={`/work/${next.slug}`} className="group md:text-right">
            <p className="eyebrow text-muted">Next</p>
            <p className="font-display mt-3 inline-flex items-center gap-2 text-xl group-hover:text-forest md:text-2xl">
              {next.title} <ArrowRight />
            </p>
          </Link>
        )}
      </footer>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: item.title,
          description: item.summary,
          url: absoluteUrl(`/work/${item.slug}`),
          author: { "@id": `${site.url}/#person` },
          dateCreated: item.date || undefined,
          keywords: [...item.domains, ...item.tools].join(", "),
        }}
      />
    </article>
  );
}
