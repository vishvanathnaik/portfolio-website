import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CareerTimeline } from "@/components/career-timeline";
import { ContactLinks } from "@/components/contact-links";
import { SectionHead } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "Vishvanath Naik studied chemical engineering at NIT Karnataka, ran programs at a Bengaluru fintech and moved to Berlin to work in operations. He writes about sustainability and systems.",
  alternates: { canonical: "/about" },
};

const principles = [
  ["Start with the decision", "What needs to be decided, by whom, and what’s in the way? The method comes after that."],
  ["Look for the constraint", "Most steps in a process aren’t the problem. One usually is, and speeding up the others doesn’t help."],
  ["Test before you scale", "Change one thing, measure it, keep it if it works. Know in advance when you’d roll it back."],
  ["Leave something usable", "A clear recommendation, an owner and a next step."],
];

const learning = [
  ["German", "A2, working toward B1."],
  ["Digital marketing", "A HubSpot Academy course, plus learning by building: this site and its newsletter are the project."],
  ["AI in everyday work", "Reusable workflows with the ChatGPT and Claude APIs for research, tracking and reporting."],
];

export default function AboutPage() {
  return (
    <>
      <header className="container-shell grid items-end gap-10 pb-14 pt-16 md:pt-24 lg:grid-cols-[1fr_16rem] lg:gap-20">
        <div>
          <h1 className="font-display max-w-3xl text-balance text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.04]">Chemical engineer by degree, operations by experience.</h1>
          <p className="text-pretty mt-6 max-w-2xl text-lg leading-8 text-muted md:text-xl md:leading-9">
            I’m Vishvanath. I studied chemical engineering, ran programs at a fintech in Bengaluru, and now I’m in Berlin looking for my next role in operations, programs, supply chain or analytics.
          </p>
        </div>
        <Image src="/profile-photo.png" alt="Portrait of Vishvanath Naik" width={284} height={284} priority className="aspect-square w-48 rounded-full object-cover lg:w-full" />
      </header>

      <section className="container-shell grid gap-6 border-t border-line pt-10 md:grid-cols-[16rem_1fr] md:gap-12" aria-labelledby="story">
        <h2 id="story" className="font-display text-xl">How I got here</h2>
        <div className="prose">
          <p>
            Chemical engineering teaches you to look at a plant as one connected system. Material goes in, something slows it down, and the whole plant runs at the speed of that one step. I did my B.Tech at <strong>NIT Karnataka</strong> with a Minor in Management. The same thinking works surprisingly well on branches, stores and delivery networks.
          </p>
          <p>
            An internship at <strong>Dime Klear</strong>, an early-stage water-filtration startup, was my first look at the commercial side. The technology was good. Who needed it, and how do you explain it to them?
          </p>
          <p>
            Then two years as a Junior Program Manager at <strong>Rupeek</strong>. Branches could only serve about 15 customers a day, and the data showed why: every loan tied up a machine for around two hours. We went from three machines per branch to five, and throughput went to 25. <Link href="/work/rupeek-branch-expansion">Here’s how that worked.</Link>
          </p>
          <p>
            Then I moved to Berlin and worked on the floor. I ran a strawberry stall for <strong>Karls Erdbeeren</strong>, picked groceries at <strong>Wolt Market</strong> and sorted parcels at <strong>GLS</strong>. At Wolt I also <Link href="/work/wolt-peak-hour-picking">redesigned the peak-hour picking workflow</Link>. You see things there that a dashboard doesn’t show.
          </p>
          <p>
            On the side I build <Link href="/work">case studies</Link> and <Link href="/writing">write</Link>, mostly about sustainability and energy. It’s the same question at a bigger scale: where is the system stuck, and what would actually move it?
          </p>
        </div>
      </section>

      <section className="container-shell mt-20 md:mt-28" aria-labelledby="timeline">
        <SectionHead id="timeline" title="The timeline" action={{ label: "Full résumé", href: "/resume" }} />
        <div className="mt-10">
          <CareerTimeline />
        </div>
      </section>

      <section className="container-shell mt-20 grid gap-14 md:mt-28 md:grid-cols-2" aria-label="Approach and learning">
        <div>
          <h2 className="font-display text-2xl">How I work</h2>
          <dl className="mt-5">
            {principles.map(([title, text]) => (
              <div key={title} className="border-t border-line py-5">
                <dt className="font-semibold">{title}</dt>
                <dd className="mt-1 leading-7 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="font-display text-2xl">What I’m learning</h2>
          <dl className="mt-5">
            {learning.map(([title, text]) => (
              <div key={title} className="border-t border-line py-5">
                <dt className="font-semibold">{title}</dt>
                <dd className="mt-1 leading-7 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-line pt-5 leading-7 text-muted">
            See also <Link href="/now" className="underline-link text-ink">what I’m doing now</Link> and <Link href="/reading" className="underline-link text-ink">what I’m reading</Link>.
          </p>
        </div>
      </section>

      <section className="container-shell mt-20 border-t border-line pt-10" aria-labelledby="links">
        <h2 id="links" className="font-display text-2xl">Say hello</h2>
        <div className="mt-5">
          <ContactLinks />
        </div>
      </section>
    </>
  );
}
