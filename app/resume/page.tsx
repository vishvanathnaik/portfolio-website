import type { Metadata } from "next";
import Link from "next/link";
import { ExperienceList } from "@/components/experience-list";
import { PageIntro } from "@/components/ui";
import { education, skills, training } from "@/data/experience";
import { cv, site } from "@/data/site";
import { getLabItem, getWork } from "@/lib/content";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Résumé of Vishvanath Naik: operations, program management, supply chain and business analytics. B.Tech Chemical Engineering, NIT Karnataka. Berlin, open to relocation.",
  alternates: { canonical: "/resume" },
};

/** The projects listed on the CV, in the same order. */
const projectSlugs = [
  "last-mile-delivery",
  "outlet-footwear-inventory-model",
  "marketplace-operations-improvement",
  "guyana-economic-transformation",
  "celebrity-endorsement-research",
];

const row = "grid gap-2 border-t border-line py-6 md:grid-cols-[16rem_1fr] md:gap-12";
const heading = "font-display mb-6 text-[clamp(1.6rem,2.7vw,2.25rem)] leading-tight";

export default function ResumePage() {
  const work = getWork();
  const projects = projectSlugs.map((slug) => work.find((w) => w.slug === slug)).filter((w) => w !== undefined);
  const automation = getLabItem("ai-workflow-automation");

  return (
    <>
      <PageIntro
        title="Operations, programs, supply chain and analytics."
        intro="Chemical engineering graduate with two years in fintech program management and hands-on operations experience in Berlin since 2025."
      >
        <div className="no-print mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a href={cv.href} download={cv.fileName} className="inline-flex min-h-12 items-center rounded-md bg-forest px-6 font-semibold text-paper transition-colors hover:bg-forest-soft">
            Download the PDF
          </a>
          <a href={`mailto:${site.email}`} className="underline-link font-medium">Email me</a>
        </div>
        <p className="mt-6 max-w-2xl text-muted">{site.availability}</p>
      </PageIntro>

      <section className="container-shell" aria-labelledby="exp">
        <h2 id="exp" className={heading}>Experience</h2>
        <ExperienceList />
      </section>

      <section className="container-shell mt-16" aria-labelledby="proj">
        <h2 id="proj" className={heading}>Self-directed projects</h2>
        <ul>
          {projects.map((p) => (
            <li key={p.slug} className={row}>
              <p className="text-[0.95rem] text-muted">{p.domains.slice(0, 2).join(", ")}</p>
              <div>
                <Link href={`/work/${p.slug}`} className="font-display text-xl leading-snug hover:text-forest">{p.title}</Link>
                <p className="mt-1 max-w-2xl leading-7 text-muted">{p.summary}</p>
              </div>
            </li>
          ))}
          {automation && (
            <li className={row}>
              <p className="text-[0.95rem] text-muted">Automation</p>
              <div>
                <Link href={`/systems-lab/${automation.slug}`} className="font-display text-xl leading-snug hover:text-forest">{automation.title}</Link>
                <p className="mt-1 max-w-2xl leading-7 text-muted">{automation.summary}</p>
              </div>
            </li>
          )}
        </ul>
      </section>

      <section className="container-shell mt-16" aria-labelledby="skills">
        <h2 id="skills" className={heading}>Skills and languages</h2>
        <dl>
          {skills.map(([k, v]) => (
            <div key={k} className={row}>
              <dt className="font-semibold">{k}</dt>
              <dd className="max-w-2xl leading-7 text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-shell mt-16" aria-labelledby="edu">
        <h2 id="edu" className={heading}>Education</h2>
        <div className={row}>
          <p className="tnum text-[0.95rem] text-muted">{education.period}</p>
          <div>
            <h3 className="font-display text-xl leading-snug">{education.degree}</h3>
            <p className="text-muted">{education.school}</p>
            <details className="mt-4 max-w-2xl">
              <summary className="cursor-pointer font-medium text-forest">Relevant coursework</summary>
              <dl className="mt-3 space-y-4">
                {education.coursework.map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-semibold">{k}</dt>
                    <dd className="leading-7 text-muted">{v}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </div>
        </div>
      </section>

      <section className="container-shell mt-16" aria-labelledby="training">
        <h2 id="training" className={heading}>Training</h2>
        <dl>
          {training.map(([k, v]) => (
            <div key={k} className={row}>
              <dt className="font-semibold">{k}</dt>
              <dd className="max-w-2xl leading-7 text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
