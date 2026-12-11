import type { Metadata } from "next";
import Link from "next/link";
import { LabBadge, PageIntro, TagList } from "@/components/ui";
import { getLab } from "@/lib/content";

export const metadata: Metadata = {
  title: "Systems Lab",
  description: "Practical experiments in AI automation, newsletter systems, research tools and business operations — with honest status labels.",
  alternates: { canonical: "/systems-lab" },
};

export default function LabPage() {
  const items = getLab();
  return (
    <>
      <PageIntro
        label="Systems lab"
        title="Things I'm building, and how they work."
        intro="Technical experiments in automation, research tooling and operations. Every entry is labelled planned, in development or shipped, and only shipped work claims results."
      >
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
          <li className="flex items-center gap-2"><LabBadge status="shipped" /> working, with evidence</li>
          <li className="flex items-center gap-2"><LabBadge status="in-development" /> being built</li>
          <li className="flex items-center gap-2"><LabBadge status="planned" /> an idea with a plan</li>
        </ul>
      </PageIntro>
      <section className="container-shell border-t border-ink" aria-label="Lab entries">
        {items.map((item, index) => (
          <article key={item.slug} className="group grid gap-6 border-b border-line py-9 md:grid-cols-[4rem_1fr_16rem] md:gap-10">
            <p className="font-mono text-xs text-forest">{String(index + 1).padStart(2, "0")}</p>
            <div>
              <LabBadge status={item.labStatus} />
              <h2 className="font-display mt-4 text-balance text-[1.7rem] leading-snug md:text-3xl">
                <Link href={`/systems-lab/${item.slug}`} className="group-hover:text-forest">
                  {item.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-muted">{item.summary}</p>
            </div>
            <div className="md:pt-1">
              <p className="eyebrow mb-3 text-muted">Stack</p>
              <TagList tags={item.stack} label="Stack" />
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
