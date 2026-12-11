import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { HeroLandscape } from "@/components/illustrations";
import { PieceCard } from "@/components/piece-card";
import { Reveal } from "@/components/reveal";
import { SubscribeBox } from "@/components/subscribe-box";
import { essays, issues, newsletter } from "@/data/writing";

export default function Home() {
  const latest = issues.at(0);
  const essay = essays.at(0);

  return (
    <>
      <section className="relative overflow-hidden bg-forest text-paper">
        <div className="container-shell grid items-center gap-10 py-20 md:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-lime">A newsletter by Vishvanath Naik</p>
            <h1 className="mt-6 text-balance text-[clamp(2.6rem,6.5vw,5.75rem)] font-medium leading-[1] tracking-[-0.05em]">
              Sustainability is a systems problem. Let&apos;s think it through.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-paper/80 md:text-xl md:leading-9">
              <strong className="font-medium text-paper">{newsletter.name}</strong> is about the systems, money and habits that decide what kind of world we end up with. One idea per issue, with pictures.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              {latest && (
                <Link
                  href={`/newsletter/${latest.slug}`}
                  className="inline-flex min-h-12 items-center gap-3 rounded-full bg-lime px-6 font-mono text-sm font-medium text-forest transition-colors hover:bg-paper"
                >
                  Read issue {latest.number} <ArrowUpRight />
                </Link>
              )}
              <a
                href={newsletter.subscribeHref}
                className="inline-flex min-h-12 items-center gap-3 rounded-full border border-paper/40 px-6 font-mono text-sm font-medium transition-colors hover:border-paper"
              >
                Subscribe by email <ArrowUpRight />
              </a>
            </div>
          </Reveal>
          <HeroLandscape className="mx-auto h-auto w-full max-w-md lg:max-w-none" />
        </div>
      </section>

      {latest && (
        <section className="container-shell py-20 md:py-28" aria-labelledby="latest-issue">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-leaf">Latest issue</p>
                <h2 id="latest-issue" className="mt-3 text-3xl font-medium tracking-[-0.03em] md:text-4xl">Fresh from the newsletter</h2>
              </div>
              <Link href="/newsletter" className="editorial-link font-mono text-sm font-medium">
                All issues <ArrowUpRight />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-10">
              <PieceCard piece={latest} href={`/newsletter/${latest.slug}`} kicker={`Issue ${latest.number}`} />
            </div>
          </Reveal>
        </section>
      )}

      <section className="bg-mint py-20 md:py-28" aria-labelledby="format">
        <div className="container-shell">
          <Reveal>
            <p className="eyebrow text-leaf">How each issue works</p>
            <h2 id="format" className="mt-3 max-w-3xl text-balance text-3xl font-medium leading-tight tracking-[-0.03em] md:text-5xl">
              From one idea to something you can use this week.
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {newsletter.format.map((step, index) => (
              <Reveal key={step.label} delay={index * 0.05}>
                <li className="h-full list-none rounded-3xl bg-white p-6 shadow-[0_1px_0_var(--line)]">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-leaf font-mono text-sm text-paper">{index + 1}</span>
                  <p className="mt-6 text-lg font-medium">{step.label}</p>
                  <p className="mt-2 leading-7 text-muted">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {essay && (
        <section className="container-shell py-20 md:py-28" aria-labelledby="essay">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-leaf">The founding essay</p>
                <h2 id="essay" className="mt-3 text-3xl font-medium tracking-[-0.03em] md:text-4xl">Start with the long read</h2>
              </div>
              <Link href="/essays" className="editorial-link font-mono text-sm font-medium">
                All essays <ArrowUpRight />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-10">
              <PieceCard piece={essay} href={`/essays/${essay.slug}`} kicker="Essay" />
            </div>
          </Reveal>
        </section>
      )}

      <section className="border-t border-line py-20 md:py-28" aria-labelledby="writer">
        <div className="container-shell grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-14">
          <Image
            src="/profile-photo.png"
            alt="Portrait of Vishvanath Naik"
            width={200}
            height={200}
            className="h-36 w-36 rounded-full object-cover ring-4 ring-mint md:h-48 md:w-48"
          />
          <Reveal>
            <p className="eyebrow text-leaf">Who&apos;s writing</p>
            <h2 id="writer" className="mt-3 max-w-3xl text-balance text-3xl font-medium leading-tight tracking-[-0.03em] md:text-4xl">
              Hi, I&apos;m Vishvanath. I trained as a chemical engineer and now live in Berlin.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              My work so far has been in program management, operations and marketing. I write to understand how systems, economics and everyday behaviour shape the world we end up living in.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 font-mono text-sm font-medium">
              <Link href="/about" className="editorial-link">About me <ArrowUpRight /></Link>
              <Link href="/projects" className="editorial-link">My work <ArrowUpRight /></Link>
              <Link href="/resume" className="editorial-link">Résumé <ArrowUpRight /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-shell pb-20 md:pb-28" aria-label="Subscribe">
        <SubscribeBox tone="dark" />
      </section>
    </>
  );
}
