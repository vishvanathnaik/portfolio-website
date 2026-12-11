import type { Metadata } from "next";
import { BlogCard } from "@/components/blog-card";
import { PieceCard } from "@/components/piece-card";
import { Reveal } from "@/components/reveal";
import { blogPosts } from "@/data/blog-posts";
import { essays } from "@/data/writing";

export const metadata: Metadata = {
  title: "Essays",
  description: "Longer essays by Vishvanath Naik on sustainability, systems, economics and human behaviour.",
  alternates: { canonical: "/essays" },
};

export default function EssaysPage() {
  const upcoming = blogPosts.filter((post) => post.status === "planned");
  return (
    <>
      <header className="bg-forest text-paper">
        <div className="container-shell py-20 md:py-28">
          <p className="eyebrow text-lime">Essays</p>
          <h1 className="mt-6 max-w-4xl text-balance text-[clamp(2.6rem,7vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.05em]">
            Longer pieces on how the world gets built.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-paper/80 md:text-xl md:leading-9">
            Where the newsletter takes one idea at a time, the essays follow a question all the way through.
          </p>
        </div>
      </header>
      <section className="container-shell py-16 md:py-24" aria-labelledby="published">
        <h2 id="published" className="eyebrow text-leaf">Published</h2>
        <div className="mt-8 grid gap-8">
          {essays.map((essay) => (
            <Reveal key={essay.slug}>
              <PieceCard piece={essay} href={`/essays/${essay.slug}`} kicker="Essay" />
            </Reveal>
          ))}
        </div>
        {upcoming.length > 0 && (
          <>
            <h2 className="eyebrow mt-20 text-leaf">In the works</h2>
            <div className="mt-8 grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line md:grid-cols-3">
              {upcoming.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
