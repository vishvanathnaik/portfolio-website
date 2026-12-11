import Image from "next/image";
import Link from "next/link";
import { ReadDepth } from "./analytics";
import { NewsletterSignup } from "./newsletter-signup";
import { ShareLinks } from "./share-links";
import { Breadcrumb, JsonLd, Prose, TagList } from "./ui";
import { absoluteUrl, categorySlug, site } from "@/data/site";
import { formatDate, getRelatedArticles, getTranslation, type Article } from "@/lib/content";
import { extractHeadings, renderMarkdown } from "@/lib/markdown";

export function articlePath(article: Pick<Article, "slug" | "lang">) {
  return article.lang === "de" ? `/de/writing/${article.slug}` : `/writing/${article.slug}`;
}

const copy = {
  en: { writing: "Writing", min: "min read", updated: "Updated", sources: "Sources & references", related: "Related essays", toc: "In this essay", read: "Lies auf Deutsch", by: "By" },
  de: { writing: "Texte", min: "Min. Lesezeit", updated: "Aktualisiert", sources: "Quellen", related: "Weitere Essays", toc: "In diesem Essay", read: "Read in English", by: "Von" },
};

export async function ArticleView({ article }: { article: Article }) {
  const t = copy[article.lang];
  const html = await renderMarkdown(article.body);
  const headings = extractHeadings(article.body);
  const related = getRelatedArticles(article);
  const translation = getTranslation(article);
  const url = absoluteUrl(articlePath(article));

  return (
    <article lang={article.lang}>
      <header className="container-shell pt-12 md:pt-16">
        <Breadcrumb
          items={[
            { label: t.writing, href: "/writing" },
            { label: article.category, href: article.lang === "en" ? `/writing/category/${categorySlug(article.category)}` : undefined },
          ]}
        />
        <h1 className="font-display mt-8 max-w-4xl text-balance text-[clamp(2.4rem,5.2vw,4.4rem)] leading-[1.05]">{article.title}</h1>
        {article.subtitle && <p className="text-pretty mt-6 max-w-2xl font-display text-xl leading-snug text-muted md:text-2xl">{article.subtitle}</p>}
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink pt-4 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-muted">
          <span>
            {t.by} <Link href="/about" className="text-ink hover:text-forest">{article.author}</Link>
          </span>
          <time dateTime={article.date}>{formatDate(article.date, article.lang)}</time>
          {article.updated && (
            <span>
              {t.updated} <time dateTime={article.updated}>{formatDate(article.updated, article.lang)}</time>
            </span>
          )}
          <span>
            {article.readingMinutes} {t.min}
          </span>
          {translation && (
            <Link href={articlePath(translation)} hrefLang={translation.lang} lang={translation.lang} className="text-forest underline-link">
              {t.read}
            </Link>
          )}
        </div>
      </header>

      {article.image && (
        <figure className="container-shell mt-10">
          <Image
            src={article.image}
            alt={article.imageAlt ?? ""}
            width={1600}
            height={900}
            priority
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="aspect-[16/9] w-full object-cover"
          />
        </figure>
      )}

      <div className="container-shell mt-12 grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-20">
        <div>
          <Prose html={html} lang={article.lang} />

          {article.references.length > 0 && (
            <section className="mt-16 max-w-2xl border-t border-ink pt-6" aria-labelledby="references">
              <h2 id="references" className="eyebrow text-forest">{t.sources}</h2>
              <ol className="mt-5 space-y-3 text-[0.95rem] leading-6">
                {article.references.map((ref, i) => (
                  <li key={`${ref.title}-${i}`} className="grid grid-cols-[2rem_1fr]">
                    <span className="font-mono text-xs text-muted">[{i + 1}]</span>
                    <span>
                      {ref.url ? (
                        <a href={ref.url} target="_blank" rel="noopener noreferrer" className="underline-link">
                          {ref.title}
                        </a>
                      ) : (
                        ref.title
                      )}
                      {(ref.publisher || ref.year) && (
                        <span className="text-muted">
                          {" "}
                          — {[ref.publisher, ref.year].filter(Boolean).join(", ")}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <div className="mt-12 max-w-2xl">
            <TagList tags={article.tags} />
          </div>
        </div>

        <aside className="no-print space-y-10 lg:sticky lg:top-28 lg:self-start">
          {headings.length >= 3 && (
            <nav aria-label={t.toc}>
              <p className="eyebrow text-muted">{t.toc}</p>
              <ol className="mt-3 space-y-2 border-l border-line pl-4 text-sm leading-6">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-muted hover:text-forest">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <ShareLinks url={url} title={article.title} />
        </aside>
      </div>

      <section className="no-print container-shell mt-20 grid gap-8 bg-forest p-6 text-paper md:grid-cols-[1fr_1.2fr] md:p-10" aria-label="Newsletter">
        <div>
          <p className="eyebrow text-sage-light/80">Enjoyed this?</p>
          <p className="font-display mt-3 text-2xl leading-snug">Get the next essay in your inbox — once a week, in English or German.</p>
        </div>
        <NewsletterSignup source={`article:${article.slug}`} tone="dark" />
      </section>

      {related.length > 0 && (
        <section className="container-shell mt-20" aria-labelledby="related">
          <h2 id="related" className="eyebrow border-t border-ink pt-5 text-forest">{t.related}</h2>
          <ul className="mt-2 grid gap-x-10 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} className="border-b border-line py-6">
                <Link href={articlePath(r)} className="group block">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-forest">{r.category}</p>
                  <p className="font-display mt-2 text-xl leading-snug group-hover:text-forest">{r.title}</p>
                  <p className="mt-2 font-mono text-[0.7rem] text-muted">{r.readingMinutes} {t.min}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <ReadDepth slug={article.slug} category={article.category} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.seoDescription ?? article.excerpt ?? article.subtitle,
          inLanguage: article.lang,
          datePublished: article.date,
          dateModified: article.updated ?? article.date,
          url,
          mainEntityOfPage: url,
          image: article.image ? absoluteUrl(article.image) : `${url}/opengraph-image`,
          author: { "@type": "Person", "@id": `${site.url}/#person`, name: article.author, url: absoluteUrl("/about") },
          publisher: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name },
          articleSection: article.category,
          keywords: article.tags.join(", "),
          wordCount: article.body.split(/\s+/).length,
          citation: article.references.map((r) => r.url ?? r.title),
        }}
      />
    </article>
  );
}

export function articleMetadata(article: Article) {
  const translation = getTranslation(article);
  const path = articlePath(article);
  const languages: Record<string, string> = { [article.lang]: path };
  if (translation) languages[translation.lang] = articlePath(translation);
  if (languages.en) languages["x-default"] = languages.en;
  const description = article.seoDescription ?? article.excerpt ?? article.subtitle ?? "";
  return {
    title: article.seoTitle ?? article.title,
    description,
    authors: [{ name: article.author }],
    alternates: { canonical: article.canonical ?? path, languages },
    openGraph: {
      type: "article" as const,
      title: article.title,
      description,
      url: absoluteUrl(path),
      locale: article.lang === "de" ? "de_DE" : "en_GB",
      publishedTime: article.date,
      modifiedTime: article.updated ?? article.date,
      authors: [absoluteUrl("/about")],
      section: article.category,
      tags: article.tags,
      ...(article.image ? { images: [{ url: article.image, alt: article.imageAlt ?? "" }] } : {}),
    },
  };
}
