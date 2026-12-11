import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/ui";
import { experience } from "@/data/experience";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Vishvanath Naik: chemical engineer by education, operations and program professional by experience, and an independent writer on sustainability, systems and conscious living in Berlin.",
  alternates: { canonical: "/about" },
};

const principles = [
  ["Start with the question", "Define the decision, audience and constraint before choosing a method or tool."],
  ["Look across the system", "Connect customer behaviour, operational reality and commercial context — not just one metric."],
  ["Make insight usable", "Turn research into a clear recommendation, an owner and a next step."],
];

const learning = [
  ["German", "A2, working towards B1 — so this site and the newsletter can be properly bilingual."],
  ["Power BI", "Adding to Excel, SQL, Python and Tableau for analytics work."],
  ["Digital marketing & SEO", "Learning by building: this site, its newsletter and its measurement are the project."],
  ["Writing in public", "Essays, field notes and a weekly newsletter on sustainability and conscious living."],
];

export default function AboutPage() {
  return (
    <>
      <header className="container-shell grid gap-12 pb-16 pt-16 md:pt-24 lg:grid-cols-[1fr_16rem] lg:gap-20">
        <Reveal>
          <p className="eyebrow text-forest">About</p>
          <h1 className="font-display mt-5 max-w-3xl text-balance text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.04]">
            Systems thinker. Practical operator. Lifelong student.
          </h1>
          <p className="text-pretty mt-6 max-w-2xl text-lg leading-8 text-muted md:text-xl md:leading-9">
            I’m Vishvanath — a chemical engineering graduate from NITK Surathkal, now based in Berlin. I’ve worked in market research, program management and frontline operations, and I write about sustainability, technology, economics and how we live.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <Image
            src="/profile-photo.png"
            alt="Portrait of Vishvanath Naik"
            width={284}
            height={284}
            priority
            className="aspect-square w-48 object-cover grayscale-[15%] lg:w-full"
          />
          <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">Berlin, Germany</p>
        </Reveal>
      </header>

      <section className="container-shell grid gap-10 border-t border-ink pt-8 md:grid-cols-[16rem_1fr] md:gap-16" aria-labelledby="story">
        <h2 id="story" className="eyebrow text-forest">The story</h2>
        <div className="prose">
          <p>
            Chemical engineering taught me to break complex problems into parts, work with imperfect information, and balance performance against real constraints. My final-year project used a neural network to control nonlinear reactors.
          </p>
          <p>
            At <strong>Dime Klear</strong>, an early-stage water-filtration startup, I moved closer to the commercial side: industry analysis, competitor research and customer segmentation for a technology that still had to find its market.
          </p>
          <p>
            As a <strong>Junior Program Manager at Rupeek</strong> in Bengaluru, I coordinated a branch equipment rollout, found the bottleneck that was holding throughput back, ran customer research and reported to management on risks and next steps.
          </p>
          <p>
            In Berlin, at <strong>Wolt Market</strong>, I worked on the frontline of quick commerce and redesigned the peak-hour picking workflow. Strategy and customer promises only matter if they hold up in daily execution.
          </p>
          <p>
            Alongside this I build independent case studies — a{" "}
            <Link href="/work/last-mile-delivery">last-mile delivery program</Link>, an{" "}
            <Link href="/work/guyana-economic-transformation">energy-led economic transformation</Link> — and write. This site is where those threads meet: the professional work, the research, and the bigger questions about sustainability and how we choose to live.
          </p>
        </div>
      </section>

      <section className="container-shell mt-20 grid gap-10 border-t border-ink pt-8 md:grid-cols-[16rem_1fr] md:gap-16" aria-labelledby="interests">
        <h2 id="interests" className="eyebrow text-forest">What I’m curious about</h2>
        <div>
          <p className="font-display max-w-2xl text-2xl leading-snug md:text-[1.75rem]">
            How technology, economics and human behaviour shape a more sustainable future — from industrial systems and climate innovation to mindfulness and conscious living.
          </p>
          <p className="mt-6 max-w-2xl leading-7 text-muted">
            Research interests: climate innovation · circular economy · energy transitions · industrial systems · economics · AI and automation in operations · cities and society · psychology and philosophy of everyday life.
          </p>
        </div>
      </section>

      <section className="container-shell mt-20" aria-labelledby="experience">
        <SectionHead id="experience" label="Experience" title="Programs, research and frontline operations." action={{ label: "Résumé", href: "/resume" }} />
        <ol className="mt-2">
          {experience.map((item) => (
            <li key={item.company} className="grid gap-3 border-b border-line py-7 md:grid-cols-[16rem_1fr] md:gap-16">
              <div className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                <p>{item.period}</p>
                <p className="mt-1">{item.location}</p>
              </div>
              <div>
                <h3 className="font-display text-2xl">
                  {item.role}, {item.company}
                </h3>
                <ul className="mt-3 max-w-2xl space-y-2 leading-7 text-muted">
                  {item.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                {item.caseStudy && (
                  <Link href={`/work/${item.caseStudy}`} className="editorial-link mt-4 font-mono text-xs">
                    Read the case study →
                  </Link>
                )}
              </div>
            </li>
          ))}
          <li className="grid gap-3 border-b border-line py-7 md:grid-cols-[16rem_1fr] md:gap-16">
            <div className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
              <p>2018 – 2022</p>
              <p className="mt-1">Surathkal</p>
            </div>
            <div>
              <h3 className="font-display text-2xl">B.Tech, Chemical Engineering</h3>
              <p className="mt-3 leading-7 text-muted">National Institute of Technology Karnataka (NITK), Surathkal</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="container-shell mt-20 grid gap-12 md:grid-cols-2" aria-label="Approach and learning">
        <div>
          <p className="eyebrow border-t border-ink pt-5 text-forest">How I work</p>
          <ol className="mt-4">
            {principles.map(([title, text], i) => (
              <li key={title} className="border-b border-line py-5">
                <p className="font-mono text-[0.7rem] text-forest">0{i + 1}</p>
                <p className="font-display mt-1 text-xl">{title}</p>
                <p className="mt-1 leading-7 text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="eyebrow border-t border-ink pt-5 text-forest">Learning now</p>
          <dl className="mt-4">
            {learning.map(([title, text]) => (
              <div key={title} className="border-b border-line py-5">
                <dt className="font-display text-xl">{title}</dt>
                <dd className="mt-1 leading-7 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-shell mt-20 border-t border-ink pt-8" aria-labelledby="links">
        <h2 id="links" className="eyebrow text-forest">Find me</h2>
        <div className="mt-6">
          <ContactLinks />
        </div>
      </section>
    </>
  );
}
