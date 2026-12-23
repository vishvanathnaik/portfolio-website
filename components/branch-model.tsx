"use client";

import { useState } from "react";

const LANES = 5;
const LOANS_PER_MACHINE = 5; // 15 customers on 3 machines, 25 on 5
const options = [3, 4, 5];

/**
 * The Rupeek branch expansion as a small model: each lane is a machine, each
 * block a customer. Amber blocks are customers the branch has no machine for.
 */
export function BranchModel({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [machines, setMachines] = useState(3);
  const served = machines * LOANS_PER_MACHINE;
  const waiting = (LANES - machines) * LOANS_PER_MACHINE;
  const dark = tone === "dark";
  const quiet = dark ? "text-sage-light" : "text-muted";

  return (
    <figure className={`rounded-xl p-5 sm:p-7 ${dark ? "bg-forest-soft text-paper" : "bg-paper-deep text-ink"}`}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <p aria-live="polite">
          <span className="font-display tnum block text-5xl leading-none sm:text-6xl">{served}</span>
          <span className={`mt-2 block ${quiet}`}>
            customers a day<span className="sr-only"> with {machines} machines, {waiting} still waiting</span>
          </span>
        </p>
        <div role="group" aria-label="Machines in the branch">
          <p className={`mb-2 text-sm ${quiet}`} aria-hidden="true">Machines in the branch</p>
          <div className="flex gap-1.5">
            {options.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={machines === n}
                aria-label={`${n} machines`}
                onClick={() => setMachines(n)}
                className={`tnum h-11 w-12 rounded-md border text-lg font-semibold transition-colors ${
                  machines === n
                    ? dark
                      ? "border-paper bg-paper text-forest"
                      : "border-forest bg-forest text-paper"
                    : dark
                      ? "border-paper/45 hover:border-paper"
                      : "border-sage hover:border-forest"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-7 space-y-2.5" aria-hidden="true">
        {Array.from({ length: LANES }, (_, lane) => {
          const active = lane < machines;
          return (
            <div key={lane} className="grid grid-cols-[5.75rem_1fr] items-center gap-3 sm:grid-cols-[6.5rem_1fr]">
              <span className={`text-sm ${active ? "" : "text-amber-label"}`} data-tone={tone}>
                {active ? `Machine ${lane + 1}` : "No machine"}
              </span>
              <span className="grid grid-cols-5 gap-1.5">
                {Array.from({ length: LOANS_PER_MACHINE }, (_, i) => (
                  <span
                    key={i}
                    style={{ transitionDelay: `${i * 55}ms` }}
                    className={`h-8 rounded transition-colors duration-300 sm:h-9 ${
                      active ? (dark ? "bg-sage-light" : "bg-forest") : "bg-amber"
                    }`}
                  />
                ))}
              </span>
            </div>
          );
        })}
      </div>

      <figcaption className={`mt-6 text-sm leading-6 ${quiet}`}>
        {waiting > 0
          ? `Each loan takes a machine about 2 hours, so the ${waiting} amber customers wait. Add a machine.`
          : "Five machines, 25 customers. This is where the branches ended up."}{" "}
        The 15 and 25 are the real before and after per branch at Rupeek. The split per machine is simple arithmetic from those.
      </figcaption>
    </figure>
  );
}
