import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { WritingIndex } from "@/components/writing-index";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { categorySlug, writingCategories } from "@/data/site";
import { formatDate, getArticles, getPlannedArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Long-form essays by Vishvanath Naik on sustainability, climate innovation, circular economy, economics, technology, mindfulness and conscious living.",
  alternates: { canonical: "/writing" },
};

export default function WritingPage() {
  const articles = [...getArticles("en"), ...getArticles("de").filter((de) => !getArticles("en").some((en) => en.translationKey === de.translationKey))];
  const planned = getPlannedArticles();
  const used = new Set(articles.map((a) => a.category));
  const items = articles.map((a) => ({
    slug: a.slug,
    href: a.lang === "de" ? `/de/writing/${a.slug}` : `/writing/${a.slug}`,
    title: a.title,
    excerpt: a.subtitle ?? a.excerpt,
    category: a.category,
    tags: a.tags,
    date: a.date,
    dateLabel: formatDate(a.date, a.lang),
    readingMinutes: a.readingMinutes,
    lang: a.lang,
  }));

  return (
    <>
      <PageIntro
        title="Essays on sustainability, systems and how we live."
        intro="Long-form writing on climate innovation, economics and industry — and on mindfulness, philosophy and conscious living. Sources are listed with every piece."
      />

      <nav className="container-shell pb-10" aria-label="More to read">
        <p className="max-w-2xl text-muted">
          Shorter pieces live in the <Link href="/field-notes" className="underline-link text-ink">field notes</Link>, books on the{" "}
          <Link href="/reading" className="underline-link text-ink">reading</Link> page, and the weekly letter in the{" "}
          <Link href="/newsletter" className="underline-link text-ink">newsletter</Link>.
        </p>
      </nav>

      <section className="container-shell" aria-label="Essays">
        {items.length > 0 ? (
          <WritingIndex items={items} categories={writingCategories.filter((c) => used.has(c))} />
        ) : (
          <div className="border-t border-line pt-8">
            <p className="max-w-xl text-muted">No essays are published yet. The first ones are below, in progress.</p>
          </div>
        )}
      </section>

      {planned.length > 0 && (
        <section className="container-shell mt-20 grid gap-10 md:grid-cols-[16rem_1fr]" aria-labelledby="on-the-desk">
          <div>
            <p className="eyebrow text-forest">On the desk</p>
            <h2 id="on-the-desk" className="font-display mt-3 text-2xl">Essays in progress</h2>
            <p className="mt-3 text-[0.95rem] leading-7 text-muted">Working titles. They’ll change.</p>
          </div>
          <ul className="border-t border-line">
            {planned.map((a) => (
              <li key={a.slug} className="border-b border-line py-6">
                <p className="text-sm text-muted">
                  <span className="text-forest">{a.category}</span> · Writing in progress
                </p>
                <p className="font-display mt-2 text-xl leading-snug md:text-2xl">{a.title}</p>
                <p className="mt-2 max-w-2xl text-[0.95rem] leading-7 text-muted">{a.excerpt}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="container-shell mt-20 grid gap-10 border-t border-line pt-8 md:grid-cols-[16rem_1fr]" aria-labelledby="categories">
        <h2 id="categories" className="eyebrow text-forest">Categories</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {writingCategories.map((c) => (
            <li key={c}>
              {used.has(c) ? (
                <Link href={`/writing/category/${categorySlug(c)}`} className="font-display text-xl underline-link">
                  {c}
                </Link>
              ) : (
                <span className="font-display text-xl text-muted/70">{c}</span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="container-shell mt-20 grid gap-8 bg-paper-deep p-6 md:grid-cols-[1fr_1.2fr] md:p-10" aria-label="Newsletter">
        <div>
          <p className="eyebrow text-forest">Get new essays by email</p>
          <p className="font-display mt-3 text-2xl leading-snug">One letter a week, in English or German.</p>
        </div>
        <NewsletterSignup source="writing-index" />
      </section>
    </>
  );
}
