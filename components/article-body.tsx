import { illustrations } from "@/components/illustrations";
import type { Block } from "@/lib/content";

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-article">
      {blocks.map((block, index) => {
        if (block.type === "heading") return <h2 key={index}>{block.text}</h2>;
        if (block.type === "quote") return <blockquote key={index}>{block.text}</blockquote>;
        if (block.type === "figure") {
          const Illustration = illustrations[block.id];
          if (!Illustration) return null;
          return (
            <figure key={index} className="-mx-4 sm:mx-0">
              <div className="overflow-hidden rounded-3xl border border-line bg-white p-3 sm:p-6">
                <Illustration className="h-auto w-full" />
              </div>
              <figcaption className="mt-3 px-4 font-mono text-xs text-muted sm:px-0">{block.caption}</figcaption>
            </figure>
          );
        }
        return <p key={index}>{block.text}</p>;
      })}
    </div>
  );
}
