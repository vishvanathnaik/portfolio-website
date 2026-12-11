import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/icons";
import { Breadcrumb, EvidenceBoundary, LabBadge, Prose, TagList, Workflow } from "@/components/ui";
import { getLab, getLabItem, getWork } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getLab().map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getLabItem(slug);
  if (!item) return {};
  return { title: `${item.title} — Systems Lab`, description: item.summary, alternates: { canonical: `/systems-lab/${slug}` } };
}

export default async function LabItemPage({ params }: Props) {
  const { slug } = await params;
  const item = getLabItem(slug);
  if (!item) notFound();
  const html = await renderMarkdown(item.body);
  const work = getWork().filter((w) => item.relatedWork.includes(w.slug));

  return (
    <article>
      <header className="container-shell pb-10 pt-12 md:pt-16">
        <Breadcrumb items={[{ label: "Systems lab", href: "/systems-lab" }, { label: item.title }]} />
        <div className="mt-8">
          <LabBadge status={item.labStatus} />
        </div>
        <h1 className="font-display mt-5 max-w-4xl text-balance text-[clamp(2.3rem,5vw,4rem)] leading-[1.05]">{item.title}</h1>
        <p className="text-pretty mt-6 max-w-2xl text-lg leading-8 text-muted md:text-xl md:leading-9">{item.summary}</p>
      </header>

      {item.workflow.length > 0 && (
        <section className="container-shell" aria-labelledby="workflow">
          <p id="workflow" className="eyebrow mb-4 text-forest">
            Workflow {item.labStatus === "planned" && <span className="text-muted">· planned, not built</span>}
          </p>
          <Workflow steps={item.workflow} planned={item.labStatus === "planned"} />
        </section>
      )}

      <div className="container-shell mt-14 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-20">
        <Prose html={html} />
        <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          {item.evidenceNote && <EvidenceBoundary>{item.evidenceNote}</EvidenceBoundary>}
          <div>
            <p className="eyebrow mb-3 text-muted">Stack</p>
            <TagList tags={item.stack} label="Stack" />
          </div>
          {item.repo && (
            <a href={item.repo} target="_blank" rel="noopener noreferrer" className="editorial-link font-mono text-xs">
              Source on GitHub <ArrowUpRight />
            </a>
          )}
          {work.length > 0 && (
            <div>
              <p className="eyebrow mb-3 text-muted">Used in</p>
              <ul className="space-y-2">
                {work.map((w) => (
                  <li key={w.slug}>
                    <Link href={`/work/${w.slug}`} className="font-display text-lg leading-snug hover:text-forest">
                      {w.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
