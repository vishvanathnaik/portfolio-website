import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { PageIntro } from "@/components/ui";
import { experience } from "@/data/experience";
import { getWork } from "@/lib/content";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Résumé of Vishvanath Naik: operations, program management and market research; B.Tech Chemical Engineering, NITK Surathkal.",
  alternates: { canonical: "/resume" },
};

const skills = [
  ["Operations & programs", "Process improvement · bottleneck analysis · KPI design · cross-functional coordination · stakeholder reporting"],
  ["Research & strategy", "Customer interviews · survey design · SWOT, PESTLE, Five Forces, 7Ps · scenario modelling"],
  ["Analytics & tools", "Excel · SQL · Python · Tableau · Power BI (learning) · Jira · Notion · Asana · MS Project · Google Workspace"],
  ["Languages", "English (C1) · German (A2, towards B1) · Kannada (native) · Hindi (professional)"],
];

export default function ResumePage() {
  const projects = getWork().filter((w) => w.kind === "Case study" || w.kind === "Model" || w.kind === "Research");
  return (
    <>
      <PageIntro
        label="Résumé"
        title="Operations, programs and research."
        intro="Chemical engineering graduate with experience across program management in fintech, market research for a cleantech startup and frontline operations in Berlin."
      >
        <a
          href="/resume.pdf"
          download
          className="mt-8 inline-flex min-h-12 items-center gap-3 bg-forest px-6 font-mono text-xs uppercase tracking-[0.1em] text-paper hover:bg-forest-soft"
        >
          Download PDF <ArrowUpRight />
        </a>
      </PageIntro>

      <section className="container-shell border-t border-ink" aria-labelledby="exp">
        <h2 id="exp" className="eyebrow pt-5 text-forest">Experience</h2>
        {experience.map((item) => (
          <div key={item.company} className="grid gap-3 border-b border-line py-7 md:grid-cols-[16rem_1fr] md:gap-16">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
              {item.period}
              <br />
              {item.location}
            </p>
            <div>
              <h3 className="font-display text-2xl">{item.role}</h3>
              <p className="text-muted">{item.company}</p>
              <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 leading-7 marker:text-sage">
                {item.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      <section className="container-shell mt-16 border-t border-ink" aria-labelledby="edu">
        <h2 id="edu" className="eyebrow pt-5 text-forest">Education</h2>
        <div className="grid gap-3 border-b border-line py-7 md:grid-cols-[16rem_1fr] md:gap-16">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">2018 – 2022</p>
          <div>
            <h3 className="font-display text-2xl">B.Tech, Chemical Engineering</h3>
            <p className="text-muted">National Institute of Technology Karnataka, Surathkal</p>
          </div>
        </div>
      </section>

      <section className="container-shell mt-16 border-t border-ink" aria-labelledby="proj">
        <h2 id="proj" className="eyebrow pt-5 text-forest">Selected projects</h2>
        <ul>
          {projects.map((p) => (
            <li key={p.slug} className="grid gap-2 border-b border-line py-5 md:grid-cols-[16rem_1fr] md:gap-16">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">{p.kind}{p.year && ` · ${p.year}`}</p>
              <div>
                <Link href={`/work/${p.slug}`} className="font-display text-xl hover:text-forest">
                  {p.title}
                </Link>
                <p className="mt-1 max-w-2xl text-[0.95rem] leading-7 text-muted">{p.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-shell mt-16 border-t border-ink" aria-labelledby="skills">
        <h2 id="skills" className="eyebrow pt-5 text-forest">Skills</h2>
        <dl>
          {skills.map(([k, v]) => (
            <div key={k} className="grid gap-2 border-b border-line py-5 md:grid-cols-[16rem_1fr] md:gap-16">
              <dt className="font-display text-xl">{k}</dt>
              <dd className="leading-7 text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
