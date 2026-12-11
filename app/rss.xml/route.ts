import { articlePath } from "@/components/article-view";
import { absoluteUrl, site } from "@/data/site";
import { getArticles, getNotes } from "@/lib/content";

export const dynamic = "force-static";

function esc(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function GET() {
  const items = [
    ...getArticles("en").map((a) => ({ title: a.title, link: absoluteUrl(articlePath(a)), date: a.date, description: a.subtitle ?? a.excerpt, category: a.category })),
    ...getArticles("de").map((a) => ({ title: a.title, link: absoluteUrl(articlePath(a)), date: a.date, description: a.subtitle ?? a.excerpt, category: a.category })),
    ...getNotes()
      .filter((n) => n.date)
      .map((n) => ({ title: `Field note: ${n.title}`, link: absoluteUrl(`/field-notes/${n.slug}`), date: n.updated ?? n.date, description: n.excerpt, category: "Field Notes" })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(site.name)} — Writing &amp; Field Notes</title>
<link>${site.url}</link>
<description>${esc(site.positioning)}</description>
<language>en</language>
<atom:link href="${absoluteUrl("/rss.xml")}" rel="self" type="application/rss+xml"/>
${items
  .map(
    (i) => `<item>
<title>${esc(i.title)}</title>
<link>${i.link}</link>
<guid isPermaLink="true">${i.link}</guid>
<pubDate>${new Date(`${i.date}T08:00:00Z`).toUTCString()}</pubDate>
<category>${esc(i.category)}</category>
<description>${esc(i.description)}</description>
</item>`,
  )
  .join("\n")}
</channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
