"use client";

import Link from "next/link";
import { useState } from "react";
import { FilterChips } from "./filter-chips";
import { GrowthBadge } from "./ui";
import type { GardenStatus } from "@/lib/content";

export type GardenItem = {
  slug: string;
  title: string;
  excerpt: string;
  type: string;
  growth: GardenStatus;
  topics: string[];
  dateLabel: string;
};

const stages = ["All", "Seedling", "Growing", "Evergreen"];

export function NotesGarden({ items, initialTopic = "All" }: { items: GardenItem[]; initialTopic?: string }) {
  const topics = ["All", ...Array.from(new Set(items.flatMap((i) => i.topics))).sort()];
  const [topic, setTopic] = useState(topics.includes(initialTopic) ? initialTopic : "All");
  const [stage, setStage] = useState("All");

  const visible = items.filter(
    (i) => (topic === "All" || i.topics.includes(topic)) && (stage === "All" || i.growth === stage.toLowerCase()),
  );

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-[auto_1fr] md:items-center md:gap-x-6">
        <span className="eyebrow text-muted">Topic</span>
        <FilterChips label="Filter notes by topic" options={topics} active={topic} onChange={setTopic} />
        <span className="eyebrow text-muted">Stage</span>
        <FilterChips label="Filter notes by growth stage" options={stages} active={stage} onChange={setStage} />
      </div>
      <p className="mt-5 font-mono text-[0.7rem] text-muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? "note" : "notes"}
      </p>
      <ul className="mt-4 grid gap-px border-y border-ink bg-line md:grid-cols-2 lg:grid-cols-3">
        {visible.map((note) => (
          <li key={note.slug} className="bg-paper">
            <Link href={`/field-notes/${note.slug}`} className="group flex h-full flex-col p-6 md:p-7">
              <div className="flex items-center justify-between gap-3">
                <GrowthBadge stage={note.growth} />
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-muted">{note.type}</span>
              </div>
              <h2 className="font-display mt-5 text-balance text-[1.45rem] leading-snug group-hover:text-forest">{note.title}</h2>
              <p className="mt-3 flex-1 text-[0.95rem] leading-7 text-muted">{note.excerpt}</p>
              <p className="mt-5 font-mono text-[0.68rem] text-muted">
                {note.topics.join(" · ")}
                {note.dateLabel && ` — ${note.dateLabel}`}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
