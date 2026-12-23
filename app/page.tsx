import Image from "next/image";
import Link from "next/link";
import { articlePath } from "@/components/article-view";
import { BranchModel } from "@/components/branch-model";
import { CareerTimeline } from "@/components/career-timeline";
import { ContactLinks } from "@/components/contact-links";
import { ArrowRight } from "@/components/icons";
import { illustrations } from "@/components/illustrations";
import { BeforeAfter, SectionHead } from "@/components/ui";
import { cv, site } from "@/data/site";
import { getArticles, getLabItem } from "@/lib/content";

export const metadata = { alternates: { canonical: "/" } };

const results = [
  {
    figure: "67% more",
    what: "customers served per branch, per day",
    before: "15",
    after: "25",
    story: "At Rupeek, the data pointed to machine time as the constraint. I coordinated the rollout of two more machines per branch across three new branches.",
    href: "/work/rupeek-branch-expansion",
    link: "How the expansion worked",
  },
  {
    figure: "22% less",
    what: "time to pick an item at peak hour",
    before: "23 s",
    after: "18 s",
    story: "At Wolt Market in Berlin, I redesigned the picking workflow one change at a time and tested each before keeping it.",
    href: "/work/wolt-peak-hour-picking",
    link: "What changed on the floor",
  },
  {
    figure: "22% less",
    what: "dock-to-departure time, in a simulation",
    before: "14.60 min",
    after: "11.39 min",
    story: "An independent case study on synthetic data. One staging queue caused 60% of the delay, so the six-week pilot is modelled around it.",
    href: "/work/last-mile-delivery",
    link: "Read the DMAIC study",
  },
];

const fit = [
  {
    area: "Operations",
    text: "Bottleneck analysis, process mapping and SOPs, backed by time on the floor in quick commerce, retail and parcels.",
    proof: { label: "Peak-hour picking at Wolt", href: "/work/wolt-peak-hour-picking" },
  },
  {
    area: "Program management",
    text: "Rollouts across Operations, Customer Experience and KYC teams, with milestones, risks and next steps tracked for leadership.",
    proof: { label: "Branch expansion at Rupeek", href: "/work/rupeek-branch-expansion" },
  },
  {
    area: "Supply chain",
    text: "Replenishment, safety stock and reorder points, plus picking, parcel sorting and dangerous-goods handling.",
    proof: { label: "Inventory and allocation model", href: "/work/outlet-footwear-inventory-model" },
  },
  {
    area: "Business analytics",
    text: "SQL, Advanced Excel, Power BI and Tableau for KPI reporting, root causes and scenario models. AI workflows where they save real time.",
    proof: { label: "Decision models in Excel", href: "/systems-lab/operations-models" },
  },
  {
    area: "Research and marketing",
    text: "Customer interviews, surveys and market analysis, and a bilingual sustainability newsletter I run myself.",
    proof: { label: "Market research, Dime Klear", href: "/work/dime-klear-market-research" },
  },
];

export default function Home() {
  const essay = getArticles()[0];
  const pipeline = getLabItem("sustainability-newsletter-automation");
  const Illustration = illustrations.bottleneck;

  return (
    <>
      <section className="bg-forest text-paper">
        <div className="container-shell grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <h1 className="font-display text-balance text-[clamp(2.5rem,5.3vw,4.5rem)] leading-[1.02]">I find the step that’s holding everything up.</h1>
            <p className="text-pretty mt-7 max-w-xl text-lg leading-8 text-sage-light md:text-xl md:leading-9">{site.supporting}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/resume" className="inline-flex min-h-12 items-center gap-3 rounded-md bg-paper px-6 font-semibold text-forest transition-colors hover:bg-sage-light">
                See my résumé <ArrowRight />
              </Link>
              <a href={cv.href} download={cv.fileName} className="underline-link font-medium">
                Download the PDF
              </a>
            </div>
            <p className="mt-9 max-w-xl text-sage-light">{site.availability}</p>
          </div>
          <BranchModel />
        </div>
      </section>

      <section className="container-shell py-20 md:py-28" aria-labelledby="results">
        <SectionHead id="results" title="What changed after I found it" action={{ label: "All case studies", href: "/work" }} />
        <ul className="mt-10">
          {results.map((r) => (
            <li key={r.href} className="grid gap-6 border-t border-line py-9 lg:grid-cols-[1.05fr_1fr_1.15fr] lg:gap-12">
              <div>
                <p className="font-display text-[2.1rem] leading-none text-forest md:text-[2.5rem]">{r.figure}</p>
                <p className="mt-3 max-w-[18rem] leading-6 text-muted">{r.what}</p>
              </div>
              <div className="max-w-md lg:pt-1">
                <BeforeAfter before={r.before} after={r.after} />
              </div>
              <div>
                <p className="max-w-xl leading-7">{r.story}</p>
                <Link href={r.href} className="editorial-link mt-3 font-medium text-forest">
                  {r.link} <ArrowRight />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-shell pb-20 md:pb-28" aria-labelledby="career">
        <SectionHead id="career" title="Where I’ve worked" action={{ label: "Full résumé", href: "/resume" }} />
        <p className="mt-4 max-w-2xl text-muted">
          Fintech programs in Bengaluru, then a move to Berlin and hands-on operations. Before that, chemical engineering with a Minor in Management at NIT Karnataka.
        </p>
        <div className="mt-10">
          <CareerTimeline />
        </div>
      </section>

      <section className="bg-paper-deep py-20 md:py-28" aria-labelledby="fit">
        <div className="container-shell">
          <SectionHead id="fit" title="Where I can help a team" />
          <dl className="mt-8">
            {fit.map((f) => (
              <div key={f.area} className="grid gap-2 border-t border-line py-6 md:grid-cols-[15rem_1fr_17rem] md:gap-10">
                <dt className="font-display text-xl leading-snug">{f.area}</dt>
                <dd className="max-w-xl leading-7 text-muted">{f.text}</dd>
                <dd>
                  <Link href={f.proof.href} className="editorial-link font-medium text-forest">
                    {f.proof.label} <ArrowRight />
                  </Link>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-shell py-20 md:py-28" aria-labelledby="writing">
        <SectionHead id="writing" title="I write about the same thing, at a bigger scale" action={{ label: "All writing", href: "/writing" }} />
        <p className="mt-4 max-w-2xl text-muted">
          Why is change so slow when so much of the technology already exists? My essays and weekly newsletter look at sustainability as a problem of systems, economics and human behaviour.
        </p>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
          {essay && (
            <Link href={articlePath(essay)} className="group block">
              <div className="rounded-xl bg-paper-deep p-4 sm:p-8">
                <Illustration className="h-auto w-full" />
              </div>
              <h3 className="font-display mt-6 text-2xl leading-snug group-hover:text-forest">{essay.title}</h3>
              <p className="mt-2 max-w-xl leading-7 text-muted">{essay.excerpt}</p>
              <p className="mt-3 text-[0.95rem] text-muted">Essay, {essay.readingMinutes} min read</p>
            </Link>
          )}
          <div className="space-y-9">
            <div>
              <h3 className="font-display text-xl leading-snug">The weekly newsletter</h3>
              <p className="mt-2 leading-7 text-muted">One idea a week, in English or German, followed through to something you can use.</p>
              <Link href="/newsletter" className="editorial-link mt-3 font-medium text-forest">
                Read issue 1 or subscribe <ArrowRight />
              </Link>
            </div>
            {pipeline && (
              <div className="border-t border-line pt-9">
                <h3 className="font-display text-xl leading-snug">How it gets made</h3>
                <p className="mt-2 leading-7 text-muted">{pipeline.summary}</p>
                <Link href={`/systems-lab/${pipeline.slug}`} className="editorial-link mt-3 font-medium text-forest">
                  See the pipeline <ArrowRight />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="container-shell" aria-labelledby="contact">
        <div className="grid items-center gap-8 border-t border-line pt-14 sm:grid-cols-[10rem_1fr] md:gap-12">
          <Image src="/profile-photo.png" alt="Portrait of Vishvanath Naik" width={284} height={284} className="aspect-square w-36 rounded-full object-cover sm:w-40" />
          <div>
            <h2 id="contact" className="font-display text-balance text-[clamp(1.6rem,2.7vw,2.25rem)] leading-tight">Got something that’s stuck, or a role to fill?</h2>
            <p className="mt-3 max-w-xl text-muted">I’m in Berlin and open to relocation. Email is the quickest way to reach me.</p>
            <div className="mt-5">
              <ContactLinks />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
