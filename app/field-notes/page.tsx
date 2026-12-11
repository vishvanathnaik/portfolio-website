import type { Metadata } from "next";
import { GrowthBadge, PageIntro } from "@/components/ui";
import { NotesGarden } from "@/components/notes-garden";
import { formatMonth, getNotes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Field Notes",
  description: "A digital garden of short observations, research notes and open questions on systems, operations, markets, energy and people.",
  alternates: { canonical: "/field-notes" },
};

export default function FieldNotesPage() {
  const items = getNotes().map((n) => ({
    slug: n.slug,
    title: n.title,
    excerpt: n.excerpt,
    type: n.type,
    growth: n.growth,
    topics: n.topics,
    dateLabel: formatMonth(n.updated ?? n.date),
  }));

  return (
    <>
      <PageIntro
        label="Field notes"
        title="Small pieces, loosely joined."
        intro="Working notes, observations and questions. Some are early seedlings, some will grow into essays or projects, and all of them may change as I learn."
      >
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
          <li className="flex items-center gap-2"><GrowthBadge stage="seedling" /> a first thought</li>
          <li className="flex items-center gap-2"><GrowthBadge stage="growing" /> being worked on</li>
          <li className="flex items-center gap-2"><GrowthBadge stage="evergreen" /> settled, for now</li>
        </ul>
      </PageIntro>
      <section className="container-shell" aria-label="Notes">
        <NotesGarden items={items} />
      </section>
    </>
  );
}
