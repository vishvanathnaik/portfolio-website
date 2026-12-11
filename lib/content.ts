import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { cache } from "react";

const CONTENT_DIR = path.join(process.cwd(), "content");

export const showDrafts = process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "1";

export type Status = "draft" | "planned" | "published";
export type Lang = "en" | "de";

export type Reference = { title: string; url?: string; publisher?: string; year?: number | string };

type Base = {
  slug: string;
  title: string;
  status: Status;
  date: string;
  updated?: string;
  body: string;
};

export type Article = Base & {
  subtitle?: string;
  category: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  author: string;
  lang: Lang;
  translationKey: string;
  excerpt: string;
  seoTitle?: string;
  seoDescription?: string;
  canonical?: string;
  references: Reference[];
  related: string[];
  newsletter: boolean;
  readingMinutes: number;
};

export type GardenStatus = "seedling" | "growing" | "evergreen";

export type Note = Base & {
  type: "note" | "observation" | "question" | "diagram";
  growth: GardenStatus;
  topics: string[];
  excerpt: string;
  related: string[];
};

export type Metric = { label: string; before?: string; after?: string; value: string; note?: string };
export type ProjectFile = { label: string; href: string; format: string };

export type WorkItem = Base & {
  summary: string;
  kind: string;
  domains: string[];
  year: string;
  period?: string;
  organisation?: string;
  role?: string;
  featured: boolean;
  order: number;
  evidence?: string;
  decision?: string;
  metrics: Metric[];
  tools: string[];
  files: ProjectFile[];
  related: string[];
};

export type LabStatus = "planned" | "in-development" | "shipped";

export type LabItem = Base & {
  summary: string;
  labStatus: LabStatus;
  stack: string[];
  workflow: { step: string; detail: string }[];
  repo?: string;
  evidenceNote?: string;
  order: number;
  relatedWork: string[];
};

export type ReadingItem = Base & {
  author: string;
  kind: string;
  growth: GardenStatus | "queued";
  question?: string;
  url?: string;
  year?: string;
  topics: string[];
};

export type Issue = Base & {
  issue: number;
  lang: Lang;
  intro: string;
  features: string[];
  notes: string[];
};

type Raw = { data: Record<string, unknown>; body: string; fileSlug: string; lang: Lang };

function toDateString(value: unknown): string {
  if (!value) return "";
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value);
}

function arr(value: unknown): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value.map(String) : [String(value)];
}

function readCollection(dir: string): Raw[] {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map((file) => {
      const source = fs.readFileSync(path.join(full, file), "utf8");
      const { data, content } = matter(source);
      const base = file.replace(/\.md$/, "");
      const lang: Lang = base.endsWith(".de") ? "de" : "en";
      return { data, body: content.trim(), fileSlug: base.replace(/\.de$/, ""), lang };
    });
}

function base(raw: Raw): Base {
  const status = (raw.data.status as Status) ?? "draft";
  return {
    slug: (raw.data.slug as string) ?? raw.fileSlug,
    title: String(raw.data.title ?? raw.fileSlug),
    status,
    date: toDateString(raw.data.date),
    updated: raw.data.updated ? toDateString(raw.data.updated) : undefined,
    body: raw.body,
  };
}

function visible<T extends Base>(items: T[], includePlanned = false): T[] {
  return items.filter(
    (item) => item.status === "published" || (includePlanned && item.status === "planned") || (showDrafts && item.status === "draft"),
  );
}

const byDateDesc = <T extends Base>(a: T, b: T) => (b.date || "").localeCompare(a.date || "");

/* ---------- Writing ---------- */

const allArticles = cache((): Article[] =>
  readCollection("writing").map((raw) => {
    const d = raw.data;
    return {
      ...base(raw),
      lang: ((d.lang as Lang) ?? raw.lang) as Lang,
      subtitle: d.subtitle as string | undefined,
      category: String(d.category ?? "Sustainability"),
      tags: arr(d.tags),
      image: d.image as string | undefined,
      imageAlt: d.imageAlt as string | undefined,
      author: String(d.author ?? "Vishvanath Naik"),
      translationKey: String(d.translationKey ?? raw.fileSlug),
      excerpt: String(d.excerpt ?? ""),
      seoTitle: d.seoTitle as string | undefined,
      seoDescription: d.seoDescription as string | undefined,
      canonical: d.canonical as string | undefined,
      references: (d.references as Reference[]) ?? [],
      related: arr(d.related),
      newsletter: Boolean(d.newsletter ?? true),
      readingMinutes: Math.max(1, Math.round(readingTime(raw.body).minutes)),
    };
  }),
);

export function getArticles(lang: Lang = "en") {
  return visible(allArticles()).filter((a) => a.lang === lang).sort(byDateDesc);
}

export function getPlannedArticles() {
  return allArticles().filter((a) => a.status === "planned" && a.lang === "en");
}

export function getArticle(slug: string, lang: Lang = "en") {
  return getArticles(lang).find((a) => a.slug === slug);
}

export function getTranslation(article: Article): Article | undefined {
  const other: Lang = article.lang === "en" ? "de" : "en";
  return getArticles(other).find((a) => a.translationKey === article.translationKey);
}

export function getRelatedArticles(article: Article, limit = 3) {
  const pool = getArticles(article.lang).filter((a) => a.slug !== article.slug);
  const explicit = article.related.map((slug) => pool.find((a) => a.slug === slug)).filter(Boolean) as Article[];
  const scored = pool
    .filter((a) => !explicit.includes(a))
    .map((a) => ({
      a,
      score: (a.category === article.category ? 3 : 0) + a.tags.filter((t) => article.tags.includes(t)).length,
    }))
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score)
    .map((x) => x.a);
  return [...explicit, ...scored].slice(0, limit);
}

/* ---------- Field notes ---------- */

const allNotes = cache((): Note[] =>
  readCollection("notes").map((raw) => ({
    ...base(raw),
    type: (raw.data.type as Note["type"]) ?? "note",
    growth: (raw.data.growth as GardenStatus) ?? "seedling",
    topics: arr(raw.data.topics),
    excerpt: String(raw.data.excerpt ?? ""),
    related: arr(raw.data.related),
  })),
);

export function getNotes() {
  return visible(allNotes()).sort(byDateDesc);
}

export function getNote(slug: string) {
  return getNotes().find((n) => n.slug === slug);
}

/* ---------- Work ---------- */

const allWork = cache((): WorkItem[] =>
  readCollection("work").map((raw) => {
    const d = raw.data;
    return {
      ...base(raw),
      summary: String(d.summary ?? ""),
      kind: String(d.kind ?? "Case study"),
      domains: arr(d.domains),
      year: String(d.year ?? ""),
      period: d.period as string | undefined,
      organisation: d.organisation as string | undefined,
      role: d.role as string | undefined,
      featured: Boolean(d.featured),
      order: Number(d.order ?? 99),
      evidence: d.evidence as string | undefined,
      decision: d.decision as string | undefined,
      metrics: (d.metrics as Metric[]) ?? [],
      tools: arr(d.tools),
      files: (d.files as ProjectFile[]) ?? [],
      related: arr(d.related),
    };
  }),
);

export function getWork() {
  return visible(allWork()).sort((a, b) => a.order - b.order);
}

export function getWorkItem(slug: string) {
  return getWork().find((w) => w.slug === slug);
}

/* ---------- Systems lab ---------- */

const allLab = cache((): LabItem[] =>
  readCollection("lab").map((raw) => {
    const d = raw.data;
    return {
      ...base(raw),
      summary: String(d.summary ?? ""),
      labStatus: (d.labStatus as LabStatus) ?? "planned",
      stack: arr(d.stack),
      workflow: (d.workflow as LabItem["workflow"]) ?? [],
      repo: d.repo as string | undefined,
      evidenceNote: d.evidenceNote as string | undefined,
      order: Number(d.order ?? 99),
      relatedWork: arr(d.relatedWork),
    };
  }),
);

export function getLab() {
  return visible(allLab()).sort((a, b) => a.order - b.order);
}

export function getLabItem(slug: string) {
  return getLab().find((l) => l.slug === slug);
}

/* ---------- Reading ---------- */

const allReading = cache((): ReadingItem[] =>
  readCollection("reading").map((raw) => {
    const d = raw.data;
    return {
      ...base(raw),
      author: String(d.author ?? ""),
      kind: String(d.kind ?? "Book"),
      growth: (d.growth as ReadingItem["growth"]) ?? "seedling",
      question: d.question as string | undefined,
      url: d.url as string | undefined,
      year: d.year ? String(d.year) : undefined,
      topics: arr(d.topics),
    };
  }),
);

export function getReading() {
  return visible(allReading()).sort(byDateDesc);
}

/* ---------- Newsletter ---------- */

const allIssues = cache((): Issue[] =>
  readCollection("newsletter").map((raw) => {
    const d = raw.data;
    return {
      ...base(raw),
      issue: Number(d.issue ?? 0),
      lang: ((d.lang as Lang) ?? raw.lang) as Lang,
      intro: String(d.intro ?? ""),
      features: arr(d.features),
      notes: arr(d.notes),
    };
  }),
);

export function getIssues() {
  return visible(allIssues()).sort((a, b) => b.issue - a.issue);
}

export function getIssue(slug: string) {
  return getIssues().find((i) => i.slug === slug);
}

/* ---------- Helpers ---------- */

export function formatDate(date: string, lang: Lang = "en") {
  if (!date) return "";
  const d = new Date(`${date}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString(lang === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function formatMonth(date: string) {
  if (!date) return "";
  const d = new Date(`${date}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}
