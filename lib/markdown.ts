import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeAutolinkHeadings, {
    behavior: "wrap",
    properties: { className: ["heading-anchor"] },
  })
  .use(rehypeStringify);

/** Render trusted, repository-authored Markdown to HTML at build time. */
export async function renderMarkdown(markdown: string): Promise<string> {
  const file = await processor.process(markdown);
  return String(file);
}

/** Pull H2 headings out of Markdown for a table of contents. */
export function extractHeadings(markdown: string) {
  return markdown
    .split("\n")
    .filter((line) => /^##\s+/.test(line))
    .map((line) => {
      const text = line.replace(/^##\s+/, "").trim();
      const id = text
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s-]/gu, "")
        .trim()
        .replace(/\s+/g, "-");
      return { text, id };
    });
}

export type Segment = { type: "html"; html: string } | { type: "figure"; id: string; caption: string };

const FIGURE = /^\[\[([a-z0-9-]+)\|(.+)\]\]\s*$/;

/**
 * Render Markdown that may contain illustration markers on their own line:
 *   [[mass-balance|Caption text]]
 * Text between markers becomes HTML; markers become figure segments.
 */
export async function renderSegments(markdown: string): Promise<Segment[]> {
  const segments: Segment[] = [];
  let buffer: string[] = [];
  const flush = async () => {
    const text = buffer.join("\n").trim();
    buffer = [];
    if (text) segments.push({ type: "html", html: await renderMarkdown(text) });
  };
  for (const line of markdown.split("\n")) {
    const match = line.trim().match(FIGURE);
    if (match) {
      await flush();
      segments.push({ type: "figure", id: match[1], caption: match[2] });
    } else {
      buffer.push(line);
    }
  }
  await flush();
  return segments;
}
