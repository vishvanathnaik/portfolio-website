import type { Metadata } from "next";
import { PieceCard } from "@/components/piece-card";
import { Reveal } from "@/components/reveal";
import { SubscribeBox } from "@/components/subscribe-box";
import { issues, newsletter } from "@/data/writing";

export const metadata: Metadata = {
  title: "Newsletter",
  description: `${newsletter.name}: ${newsletter.tagline}`,
  alternates: { canonical: "/newsletter" },
};

export default function NewsletterPage() {
  return (
    <>
      <header className="bg-forest text-paper">
        <div className="container-shell py-20 md:py-28">
          <p className="eyebrow text-lime">The newsletter</p>
          <h1 className="mt-6 max-w-4xl text-balance text-[clamp(2.6rem,7vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.05em]">
            {newsletter.name}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-paper/80 md:text-xl md:leading-9">{newsletter.tagline}</p>
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {newsletter.format.map((step, index) => (
              <li key={step.label} className="rounded-2xl border border-paper/15 bg-paper/5 p-5">
                <p className="font-mono text-xs text-lime">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-3 font-medium">{step.label}</p>
                <p className="mt-1 text-sm leading-6 text-paper/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </header>
      <section className="container-shell py-16 md:py-24" aria-labelledby="issues">
        <h2 id="issues" className="eyebrow text-leaf">All issues</h2>
        <div className="mt-8 grid gap-8">
          {issues.map((issue) => (
            <Reveal key={issue.slug}>
              <PieceCard piece={issue} href={`/newsletter/${issue.slug}`} kicker={`Issue ${issue.number}`} />
            </Reveal>
          ))}
        </div>
        <div className="mt-16">
          <SubscribeBox />
        </div>
      </section>
    </>
  );
}
