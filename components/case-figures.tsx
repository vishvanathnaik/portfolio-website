"use client";

import { useId, useState } from "react";
import { BranchModel } from "./branch-model";

const panel = "rounded-xl bg-paper-deep p-5 sm:p-7";
const big = "font-display tnum text-4xl leading-none sm:text-5xl";

function Choice<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-2 text-sm text-muted" aria-hidden="true">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={`tnum min-h-11 rounded-md border px-4 font-semibold transition-colors ${
              value === o.value ? "border-forest bg-forest text-paper" : "border-sage hover:border-forest"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Wolt: what 23 to 18 seconds means for one order ---------- */

const BEFORE_S = 23;
const AFTER_S = 18;

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function PickingModel() {
  const [items, setItems] = useState(20);
  const before = items * BEFORE_S;
  const after = items * AFTER_S;
  return (
    <figure className={panel}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <p aria-live="polite">
          <span className={`${big} text-forest`}>{clock(before - after)}</span>
          <span className="mt-2 block text-muted">minutes saved on an order of {items} items</span>
        </p>
        <Choice label="Items in the order" options={[10, 20, 40].map((n) => ({ value: n, label: String(n) }))} value={items} onChange={setItems} />
      </div>
      <dl className="mt-8 space-y-5">
        {(
          [
            ["Before, 23 seconds an item", before, "bg-sage"],
            ["After, 18 seconds an item", after, "bg-forest"],
          ] as const
        ).map(([label, total, color]) => (
          <div key={label}>
            <dt className="flex justify-between gap-4 text-[0.95rem]">
              <span>{label}</span>
              <span className="tnum font-semibold">{clock(total)}</span>
            </dt>
            <dd className="mt-2 flex h-9 gap-[2px]" style={{ width: `${(total / before) * 100}%` }} aria-hidden="true">
              {Array.from({ length: items }, (_, i) => (
                <span key={i} className={`flex-1 rounded-[2px] ${color}`} />
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-6 text-sm leading-6 text-muted">
        Each block is one item, drawn to the time it takes. 23 and 18 seconds are the measured averages at peak hour. The order totals multiply them out.
      </figcaption>
    </figure>
  );
}

/* ---------- Last mile: which stage is worth fixing ---------- */

const DOCK = 14.6;
const QUEUE = DOCK * 0.6;
const OTHER = DOCK - QUEUE;
type Fix = "none" | "other" | "queue";

function DockModel() {
  const [fix, setFix] = useState<Fix>("none");
  const queue = fix === "queue" ? QUEUE / 2 : QUEUE;
  const other = fix === "other" ? OTHER / 2 : OTHER;
  const total = queue + other;
  const saved = DOCK - total;
  return (
    <figure className={panel}>
      <p aria-live="polite">
        <span className={`${big} text-forest`}>{total.toFixed(1)}</span>
        <span className="mt-2 block text-muted">
          minutes from dock to departure{saved > 0 ? `, ${saved.toFixed(1)} minutes faster` : " in the baseline"}
        </span>
      </p>
      <div className="mt-7 rounded-md bg-paper p-1.5" aria-hidden="true">
        <div className="flex h-14 gap-1">
          <span className="flex items-center overflow-hidden rounded bg-amber px-3 text-sm font-semibold transition-[width] duration-500" style={{ width: `${(queue / DOCK) * 100}%` }}>
            <span className="truncate">Staging queue</span>
          </span>
          <span className="flex items-center overflow-hidden rounded bg-sage-light px-3 text-sm font-semibold transition-[width] duration-500" style={{ width: `${(other / DOCK) * 100}%` }}>
            <span className="truncate">Other stages</span>
          </span>
        </div>
      </div>
      <p className="tnum mt-3 text-[0.95rem]">
        Staging queue {queue.toFixed(1)} min, the other four stages together {other.toFixed(1)} min
      </p>
      <div className="mt-6">
        <Choice<Fix>
          label="Where would you spend the effort?"
          options={[
            { value: "none", label: "Baseline" },
            { value: "other", label: "Halve the other four" },
            { value: "queue", label: "Halve the queue" },
          ]}
          value={fix}
          onChange={setFix}
        />
      </div>
      <figcaption className="mt-6 text-sm leading-6 text-muted">
        Fixing one queue beats fixing four other stages. The 14.6 minutes and the 60% share come from the study’s synthetic baseline, and halving is just an illustration. The modelled pilot reached 11.39 minutes.
      </figcaption>
    </figure>
  );
}

/* ---------- Guyana: the downside trigger as a rule you can test ---------- */

function Slider({ label, value, display, min, max, step, limit, tripped, onChange }: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  limit: string;
  tripped: boolean;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} className="font-display tnum text-xl">{display}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-8 w-full cursor-pointer accent-forest"
      />
      <p className={`text-sm ${tripped ? "font-semibold text-clay" : "text-muted"}`}>
        {tripped ? "Below the limit" : "Above the limit"} of {limit}
      </p>
    </div>
  );
}

function TriggerModel() {
  const [revenue, setRevenue] = useState(100);
  const [buffer, setBuffer] = useState(3.2);
  const lowRevenue = revenue < 80;
  const lowBuffer = buffer < 2;
  const tripped = lowRevenue || lowBuffer;
  return (
    <figure className={panel}>
      <div className="grid gap-7">
        <Slider label="Petroleum-revenue outlook, against the reference path" value={revenue} display={`${revenue}%`} min={50} max={120} step={1} limit="80%" tripped={lowRevenue} onChange={setRevenue} />
        <Slider label="Modelled savings buffer" value={buffer} display={`US$${buffer.toFixed(1)}B`} min={0.5} max={5} step={0.1} limit="US$2 billion" tripped={lowBuffer} onChange={setBuffer} />
      </div>
      <p className={`mt-7 rounded-md p-5 ${tripped ? "bg-amber text-ink" : "bg-forest text-paper"}`} aria-live="polite">
        <span className="font-display block text-xl leading-snug">{tripped ? "Trigger pulled: save more" : "Keep the Balanced Transformation portfolio"}</span>
        <span className="mt-1 block">
          {tripped ? "New discretionary commitments are re-sequenced and savings go up." : "Keep investing in productivity, skills and exports while the buffer grows."}
        </span>
      </p>
      <figcaption className="mt-6 text-sm leading-6 text-muted">
        Move either slider below its limit. The two limits are the real rule in my model. The starting positions are only examples.
      </figcaption>
    </figure>
  );
}

const figures: Record<string, { title: string; Figure: () => React.ReactElement }> = {
  "rupeek-branch-expansion": { title: "Try it: add a machine", Figure: () => <BranchModel tone="light" /> },
  "wolt-peak-hour-picking": { title: "Try it: what five seconds is worth", Figure: PickingModel },
  "last-mile-delivery": { title: "Try it: pick the stage to fix", Figure: DockModel },
  "guyana-economic-transformation": { title: "Try it: when should the plan change?", Figure: TriggerModel },
};

export function CaseFigure({ slug }: { slug: string }) {
  const entry = figures[slug];
  if (!entry) return null;
  return (
    <div>
      <h2 className="font-display mb-5 text-2xl leading-snug">{entry.title}</h2>
      <entry.Figure />
    </div>
  );
}
