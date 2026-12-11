import type { Metadata } from "next";
import { GrowthBadge, PageIntro, TagList } from "@/components/ui";
import { getReading } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Reading",
  description: "Books, papers and articles Vishvanath Naik is reading on systems, economics, energy, sustainability and people — with reading questions and notes.",
  alternates: { canonical: "/reading" },
};

export default async function ReadingPage() {
  const items = await Promise.all(getReading().map(async (r) => ({ ...r, html: await renderMarkdown(r.body) })));
  return (
    <>
      <PageIntro
        label="Reading"
        title="Books and papers that change how I see systems."
        intro="Reading notes on systems, organisations, economics, energy and people. These are notes and open questions — not endorsements or final verdicts."
      />
      <section className="container-shell border-t border-ink" aria-label="Reading list">
        {items.map((item) => (
          <article key={item.slug} id={item.slug} className="grid gap-6 border-b border-line py-9 md:grid-cols-[14rem_1fr] md:gap-12">
            <div className="space-y-3">
              <GrowthBadge stage={item.growth} />
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">
                {item.kind}
                {item.year && ` · ${item.year}`}
              </p>
            </div>
            <div>
              <h2 className="font-display text-balance text-[1.7rem] leading-snug md:text-3xl">
                {item.url ? (
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-forest">
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
              </h2>
              <p className="mt-1 text-muted">{item.author}</p>
              <div className="prose mt-4 text-[1.02rem]" dangerouslySetInnerHTML={{ __html: item.html }} />
              {item.question && (
                <p className="mt-5 max-w-2xl border-l-2 border-sage pl-4 font-display text-lg italic leading-snug text-forest">
                  {item.question}
                </p>
              )}
              <div className="mt-5">
                <TagList tags={item.topics} label="Topics" />
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
