import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Fixed-scope research, operations and sustainability-reporting support for startups and SMEs, from Vishvanath Naik in Berlin.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    title: "Urban impact & market research",
    items: ["Market and competitor mapping", "Customer and neighbourhood insight", "Positioning analysis", "Interview synthesis"],
    entry: "Research Sprint",
    price: "from €249",
    scope: "5–7 working days",
  },
  {
    title: "Operations & program management",
    items: ["Process mapping", "Bottleneck analysis", "KPI and reporting design", "Project coordination"],
    entry: "Operations Diagnostic",
    price: "from €349",
    scope: "Scoped to the problem",
  },
  {
    title: "ESG & sustainability reporting support",
    items: ["Baseline reviews", "Material-topic research", "Data-collection frameworks", "Report drafting"],
    entry: "Sustainability Starter",
    price: "from €399",
    scope: "Tailored scope",
    note: "This work does not replace legal advice, formal assurance or a statutory audit.",
  },
];

const steps = [
  ["Frame the decision", "What do you need to decide, improve or report — and by when?"],
  ["Set the scope", "A fixed scope and price before any work starts."],
  ["Build the evidence", "Research, data and interviews, with sources kept traceable."],
  ["Hand over the next move", "A clear recommendation, owner and next step."],
];

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        label="Services"
        title="Clearer markets. Stronger operations. Credible impact."
        intro="I help startups and SMEs investigate growth, execution and sustainability questions and turn the evidence into usable decisions. Best fit: climate & energy, urban & mobility, logistics & retail, and industrial SMEs."
      />
      <section className="container-shell grid gap-px border-y border-ink bg-line md:grid-cols-3" aria-label="Services">
        {services.map((s) => (
          <article key={s.title} className="flex flex-col bg-paper py-8 md:px-7 md:first:pl-0 md:last:pr-0">
            <h2 className="font-display text-2xl leading-snug">{s.title}</h2>
            <ul className="mt-5 flex-1 space-y-2 text-[0.95rem] text-muted">
              {s.items.map((i) => (
                <li key={i}>— {i}</li>
              ))}
            </ul>
            <div className="mt-8 border-t border-line pt-5">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">Entry product</p>
              <p className="mt-1 font-display text-xl">{s.entry}</p>
              <p className="mt-1 font-mono text-sm text-forest">
                {s.price} · <span className="text-muted">{s.scope}</span>
              </p>
              {s.note && <p className="mt-4 text-xs leading-5 text-muted">{s.note}</p>}
            </div>
          </article>
        ))}
      </section>
      <section className="container-shell mt-20 grid gap-10 md:grid-cols-[16rem_1fr]" aria-labelledby="process">
        <h2 id="process" className="eyebrow text-forest">How an engagement runs</h2>
        <ol className="grid gap-px border-y border-line bg-line sm:grid-cols-2">
          {steps.map(([t, d], i) => (
            <li key={t} className="bg-paper py-5 sm:p-5">
              <p className="font-mono text-[0.7rem] text-forest">0{i + 1}</p>
              <p className="font-display mt-1 text-xl">{t}</p>
              <p className="mt-1 text-[0.95rem] leading-7 text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="container-shell mt-20 border-t border-ink pt-8">
        <p className="font-display max-w-2xl text-3xl leading-snug">Tell me what you need to decide, improve or report.</p>
        <Link href="/contact" className="mt-6 inline-flex min-h-12 items-center gap-3 bg-forest px-6 font-mono text-xs uppercase tracking-[0.1em] text-paper hover:bg-forest-soft">
          Start a conversation <ArrowRight />
        </Link>
      </section>
    </>
  );
}
