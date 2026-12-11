import Link from "next/link";
import { ArticleBody } from "@/components/article-body";
import { SubscribeBox } from "@/components/subscribe-box";
import { readingTime, type Block } from "@/lib/content";
import { formatDate, type Piece } from "@/data/writing";

export function ArticlePage({
  piece,
  blocks,
  kicker,
  back,
}: {
  piece: Piece;
  blocks: Block[];
  kicker: string;
  back: { label: string; href: string };
}) {
  return (
    <article>
      <header className="bg-forest text-paper">
        <div className="container-shell max-w-4xl py-16 md:py-24">
          <Link href={back.href} className="font-mono text-xs text-lime hover:text-paper">← {back.label}</Link>
          <p className="eyebrow mt-10 text-lime">{kicker}</p>
          <h1 className="mt-5 text-balance text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.045em]">{piece.title}</h1>
          {piece.subtitle && <p className="mt-5 max-w-2xl text-xl leading-8 text-paper/80">{piece.subtitle}</p>}
          <p className="mt-8 font-mono text-xs text-paper/70">
            Vishvanath Naik · {formatDate(piece.date)} · {readingTime(blocks)} min read
          </p>
        </div>
      </header>
      <div className="container-shell max-w-[44rem] py-12 md:py-16">
        <ArticleBody blocks={blocks} />
      </div>
      <div className="container-shell max-w-4xl pb-20 md:pb-28">
        <SubscribeBox />
      </div>
    </article>
  );
}
