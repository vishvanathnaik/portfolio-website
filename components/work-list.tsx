"use client";

import { useState } from "react";
import { EntryRow, TagList } from "./ui";
import { FilterChips } from "./filter-chips";

export type WorkListItem = {
  slug: string;
  title: string;
  summary: string;
  kind: string;
  year: string;
  period?: string;
  organisation?: string;
  domains: string[];
  headline?: { value: string; label: string };
};

export function WorkList({ items }: { items: WorkListItem[] }) {
  const domains = ["All", ...Array.from(new Set(items.flatMap((i) => i.domains))).sort()];
  const [active, setActive] = useState("All");
  const visible = active === "All" ? items : items.filter((i) => i.domains.includes(active));

  return (
    <div>
      <FilterChips label="Filter work by domain" options={domains} active={active} onChange={setActive} />
      <p className="mt-4 font-mono text-[0.7rem] text-muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? "entry" : "entries"}
      </p>
      <div className="mt-4 border-t border-ink">
        {visible.map((item) => (
          <EntryRow
            key={item.slug}
            headingLevel={2}
            href={`/work/${item.slug}`}
            meta={
              <>
                <span className="text-forest">{item.kind}</span>
                {item.organisation && <span>{item.organisation}</span>}
                {(item.period || item.year) && <span>{item.period ?? item.year}</span>}
              </>
            }
            title={item.title}
            excerpt={item.summary}
            footer={<TagList tags={item.domains} label="Domains" />}
            aside={
              item.headline ? (
                <div>
                  <p className="font-display text-3xl leading-none text-forest">{item.headline.value}</p>
                  <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-muted">{item.headline.label}</p>
                </div>
              ) : null
            }
          />
        ))}
      </div>
    </div>
  );
}
