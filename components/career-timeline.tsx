import { experience, periodLabel } from "@/data/experience";

const FIRST_YEAR = 2021;
const LAST_YEAR = 2026;
const TOTAL = (LAST_YEAR - FIRST_YEAR + 1) * 12;

function monthIndex(value: string) {
  const [year, month] = value.split("-").map(Number);
  return (year - FIRST_YEAR) * 12 + month - 1;
}

/** Jobs on one time axis, drawn to scale. */
export function CareerTimeline() {
  const years = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);
  return (
    <div>
      <div className="hidden grid-cols-[17rem_1fr] md:grid" aria-hidden="true">
        <span />
        <div className="grid grid-cols-6 text-sm text-muted">
          {years.map((y) => (
            <span key={y} className="tnum border-l border-line pb-2 pl-2">{y}</span>
          ))}
        </div>
      </div>
      <ol>
        {experience.map((item) => {
          const start = monthIndex(item.start);
          const length = monthIndex(item.end) - start + 1;
          return (
            <li key={item.company} className="grid gap-2 py-3 md:grid-cols-[17rem_1fr] md:gap-0 md:py-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 md:block md:py-3 md:pr-6">
                <p className={`leading-6 ${item.isBreak ? "text-muted" : "font-semibold"}`}>{item.company}</p>
                <p className="text-[0.95rem] leading-6 text-muted">{item.role}</p>
              </div>
              <div className="relative h-5 bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px)] bg-[length:calc(100%/6)_100%] md:h-auto">
                <span
                  className={`absolute top-1/2 h-4 -translate-y-1/2 rounded-sm md:h-6 ${item.isBreak ? "border border-dashed border-sage" : "bg-forest"}`}
                  style={{ left: `${(start / TOTAL) * 100}%`, width: `${(length / TOTAL) * 100}%` }}
                  aria-hidden="true"
                />
                <span
                  className="tnum absolute top-1/2 hidden -translate-y-1/2 whitespace-nowrap text-sm text-muted md:block"
                  style={
                    start / TOTAL > 0.5
                      ? { right: `calc(${100 - (start / TOTAL) * 100}% + 0.6rem)` }
                      : { left: `calc(${((start + length) / TOTAL) * 100}% + 0.6rem)` }
                  }
                >
                  <span className="bg-paper px-1">{periodLabel(item)}</span>
                </span>
              </div>
              <p className="tnum text-sm text-muted md:hidden">{periodLabel(item)}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
