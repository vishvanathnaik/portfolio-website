"use client";

import { useMemo, useState } from "react";
import { SearchIcon } from "./icons";
import { EntryRow } from "./ui";
import { FilterChips } from "./filter-chips";

export type WritingIndexItem = {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  date: string;
  dateLabel: string;
  readingMinutes: number;
  lang: string;
};

export function WritingIndex({ items, categories }: { items: WritingIndexItem[]; categories: string[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (!q) return true;
      return [item.title, item.excerpt, item.category, ...item.tags].join(" ").toLowerCase().includes(q);
    });
  }, [items, query, category]);

  return (
    <div>
      {items.length > 5 && (<>
      <div className="grid gap-5 md:grid-cols-[18rem_1fr] md:items-start">
        <label className="relative block">
          <span className="sr-only">Search writing</span>
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search essays"
            className="min-h-11 w-full rounded-md border border-line bg-transparent pl-10 pr-3 text-[0.95rem] outline-none focus:border-forest"
          />
        </label>
        <FilterChips label="Filter by category" options={["All", ...categories]} active={category} onChange={setCategory} />
      </div>
      <p className="mt-5 text-sm text-muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? "essay" : "essays"}
        {query && ` matching “${query}”`}
      </p>
      </>)}
      <div className="mt-4 border-t border-line">
        {visible.map((item) => (
          <EntryRow
            key={item.href}
            headingLevel={2}
            href={item.href}
            meta={
              <>
                <span className="text-forest">{item.category}</span>
                <time dateTime={item.date}>{item.dateLabel}</time>
                <span>{item.readingMinutes} min read</span>
                {item.lang === "de" && <span>Deutsch</span>}
              </>
            }
            title={item.title}
            excerpt={item.excerpt}
          />
        ))}
        {visible.length === 0 && <p className="py-10 text-muted">Nothing matches yet. Try another word or category.</p>}
      </div>
    </div>
  );
}
