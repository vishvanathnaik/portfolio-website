import fs from "node:fs";
import path from "node:path";
import { essays, issues, type Piece } from "@/data/writing";

export type Block =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string }
  | { type: "figure"; id: string; caption: string };

const contentRoot = path.join(process.cwd(), "content");

function parse(markdown: string): Block[] {
  return markdown
    .split(/\n\s*\n/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk): Block => {
      const figure = chunk.match(/^\[\[([a-z-]+)\|(.+)\]\]$/);
      if (figure) return { type: "figure", id: figure[1], caption: figure[2] };
      if (chunk.startsWith("## ")) return { type: "heading", text: chunk.slice(3) };
      if (chunk.startsWith("> ")) return { type: "quote", text: chunk.slice(2) };
      return { type: "paragraph", text: chunk.replace(/\n/g, " ") };
    });
}

function load(folder: "essays" | "newsletter", slug: string) {
  return parse(fs.readFileSync(path.join(contentRoot, folder, `${slug}.md`), "utf8"));
}

export function readingTime(blocks: Block[]) {
  const words = blocks
    .filter((block) => block.type !== "figure")
    .reduce((total, block) => total + ("text" in block ? block.text.split(/\s+/).length : 0), 0);
  return Math.max(1, Math.round(words / 230));
}

export function getEssay(slug: string): { piece: Piece; blocks: Block[] } | undefined {
  const piece = essays.find((item) => item.slug === slug);
  return piece ? { piece, blocks: load("essays", slug) } : undefined;
}

export function getIssue(slug: string): { piece: Piece; blocks: Block[] } | undefined {
  const piece = issues.find((item) => item.slug === slug);
  return piece ? { piece, blocks: load("newsletter", slug) } : undefined;
}
