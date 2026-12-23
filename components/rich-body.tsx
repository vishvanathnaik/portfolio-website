import { illustrations } from "./illustrations";
import { renderSegments } from "@/lib/markdown";

/** Markdown body with inline illustrations ([[id|caption]] markers). */
export async function RichBody({ markdown, lang, essay = false }: { markdown: string; lang?: string; essay?: boolean }) {
  const segments = await renderSegments(markdown);
  return (
    <div lang={lang} className={`min-w-0 max-w-[42rem] ${essay ? "essay" : ""}`}>
      {segments.map((segment, index) => {
        if (segment.type === "html") {
          return <div key={index} className="prose [&+&]:mt-[1.25em]" dangerouslySetInnerHTML={{ __html: segment.html }} />;
        }
        const Illustration = illustrations[segment.id];
        if (!Illustration) return null;
        return (
          <figure key={index} className="my-12">
            <div className="rounded-lg bg-paper-deep p-3 sm:p-6">
              <Illustration className="h-auto w-full" />
            </div>
            <figcaption className="mt-3 text-sm text-muted">{segment.caption}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}
