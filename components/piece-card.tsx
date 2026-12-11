import Link from "next/link";
import { illustrations } from "@/components/illustrations";
import { formatDate, type Piece } from "@/data/writing";
import { ArrowUpRight } from "./icons";

export function PieceCard({ piece, href, kicker }: { piece: Piece; href: string; kicker: string }) {
  const Cover = illustrations[piece.cover];
  return (
    <Link
      href={href}
      className="group grid h-full overflow-hidden rounded-[2rem] border border-line bg-white transition-colors hover:border-leaf md:grid-cols-[1.1fr_1fr]"
    >
      <div className="flex items-center bg-mint p-5 md:p-8">{Cover && <Cover className="h-auto w-full" />}</div>
      <div className="flex flex-col p-7 md:p-10">
        <p className="eyebrow text-leaf">{kicker}</p>
        <h3 className="mt-5 text-balance text-2xl font-medium leading-tight tracking-[-0.025em] md:text-3xl">{piece.title}</h3>
        {piece.subtitle && <p className="mt-3 text-lg leading-7 text-ink/80">{piece.subtitle}</p>}
        <p className="mt-5 flex-1 leading-7 text-muted">{piece.excerpt}</p>
        <p className="mt-8 flex items-center justify-between border-t border-line pt-5 font-mono text-xs text-muted">
          <span>{formatDate(piece.date)}</span>
          <span className="inline-flex items-center gap-2 text-ink group-hover:text-leaf">Read <ArrowUpRight /></span>
        </p>
      </div>
    </Link>
  );
}
