import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { WorkList } from "@/components/work-list";
import { getWork } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies and professional work by Vishvanath Naik across operations, program management, market research, strategy and analytics.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const items = getWork().map((w) => ({
    slug: w.slug,
    title: w.title,
    summary: w.summary,
    kind: w.kind,
    year: w.year,
    period: w.period,
    organisation: w.organisation,
    domains: w.domains,
    headline: (() => {
      const m = w.metrics.find((x) => x.before || x.after);
      return m ? { value: m.value, label: m.label } : undefined;
    })(),
  }));

  return (
    <>
      <PageIntro
        label="Work"
        title="Case studies from operations, programs and research."
        intro="Professional work and independent case studies. Each one says what's real, what's modelled and what's still a hypothesis."
      >
        <p className="mt-6 text-[0.95rem] text-muted">
          Looking for help on a project? See <Link href="/services" className="underline-link text-ink">services</Link> or the{" "}
          <Link href="/resume" className="underline-link text-ink">résumé</Link>.
        </p>
      </PageIntro>
      <section className="container-shell" aria-label="Work entries">
        <WorkList items={items} />
      </section>
    </>
  );
}
