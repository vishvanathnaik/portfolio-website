"use client";

import Link from "next/link";
import { useState } from "react";
import { areas, experience, periodLabel, type Area } from "@/data/experience";
import { FilterChips } from "./filter-chips";
import { ArrowRight } from "./icons";

const ALL = "Everything";

/** Work history a reader can narrow to the area they are hiring for. */
export function ExperienceList() {
  const [active, setActive] = useState<string>(ALL);
  const matches = (a: Area[]) => active === ALL || a.includes(active as Area);
  const jobs = experience
    .map((item) => ({ ...item, shown: item.details.filter((d) => matches(d.areas)) }))
    .filter((item) => item.shown.length > 0 || (active === ALL && item.isBreak));
  const count = jobs.reduce((n, item) => n + item.shown.length, 0);

  return (
    <div>
      <div className="no-print">
        <p className="mb-3 text-muted">Hiring for something specific? Show only what fits.</p>
        <FilterChips label="Filter experience by area" options={[ALL, ...areas]} active={active} onChange={setActive} />
        <p className="sr-only" aria-live="polite">{count} points shown</p>
      </div>
      <div className="mt-6">
        {jobs.map((item) => (
          <div key={item.company} className="grid gap-3 border-t border-line py-8 md:grid-cols-[16rem_1fr] md:gap-12">
            <p className="tnum text-[0.95rem] leading-6 text-muted">
              {periodLabel(item)}
              {item.location && (
                <>
                  <br />
                  {item.location}
                </>
              )}
            </p>
            <div>
              <h3 className="font-display text-xl leading-snug">{item.isBreak ? item.company : item.role}</h3>
              <p className="text-muted">{item.isBreak ? item.role : item.company}</p>
              {item.shown.length > 0 && (
                <ul className="mt-4 max-w-2xl list-disc space-y-2.5 pl-5 leading-7 marker:text-sage">
                  {item.shown.map((d) => (
                    <li key={d.text}>{d.text}</li>
                  ))}
                </ul>
              )}
              {item.caseStudy && (
                <Link href={`/work/${item.caseStudy}`} className="editorial-link no-print mt-4 font-medium text-forest">
                  Read the case study <ArrowRight />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
