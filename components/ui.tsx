import Link from "next/link";
import type { GardenStatus, LabStatus, Metric } from "@/lib/content";
import { ArrowRight, ArrowUpRight, GrowthGlyph } from "./icons";
import { Reveal } from "./reveal";

/* Page intro: label, serif title, standfirst. */
export function PageIntro({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="container-shell pb-12 pt-16 md:pb-16 md:pt-24">
      <Reveal>
        <p className="eyebrow text-forest">{label}</p>
        <h1 className="font-display mt-5 max-w-4xl text-balance text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.04]">{title}</h1>
        {intro && <p className="text-pretty mt-6 max-w-2xl text-lg leading-8 text-muted md:text-xl md:leading-9">{intro}</p>}
        {children}
      </Reveal>
    </header>
  );
}

/* Section heading with left label column on desktop. */
export function SectionHead({
  id,
  label,
  title,
  action,
}: {
  id?: string;
  label: string;
  title: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="flex flex-col gap-4 border-t border-ink pt-5 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow text-forest">{label}</p>
        <h2 id={id} className="font-display mt-3 max-w-2xl text-balance text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">
          {title}
        </h2>
      </div>
      {action && (
        <Link href={action.href} className="editorial-link w-fit shrink-0 font-mono text-xs font-medium uppercase tracking-[0.1em]">
          {action.label} <ArrowRight />
        </Link>
      )}
    </div>
  );
}

const growthLabel: Record<string, string> = {
  seedling: "Seedling",
  growing: "Growing",
  evergreen: "Evergreen",
  queued: "On the shelf",
};

export function GrowthBadge({ stage }: { stage: GardenStatus | "queued" }) {
  const color = stage === "evergreen" ? "text-forest" : stage === "growing" ? "text-[#5d7350]" : stage === "seedling" ? "text-clay" : "text-muted";
  return (
    <span className={`inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.1em] ${color}`}>
      <GrowthGlyph stage={stage} />
      {growthLabel[stage]}
    </span>
  );
}

const labLabel: Record<LabStatus, string> = { planned: "Planned", "in-development": "In development", shipped: "Shipped" };

export function LabBadge({ status }: { status: LabStatus }) {
  const style =
    status === "shipped"
      ? "border-forest bg-forest text-paper"
      : status === "in-development"
        ? "border-forest text-forest"
        : "border-dashed border-muted text-muted";
  return <span className={`inline-flex items-center border px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] ${style}`}>{labLabel[status]}</span>;
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex border border-line px-2 py-0.5 font-mono text-[0.68rem] text-muted">{children}</span>;
}

export function TagList({ tags, label = "Tags" }: { tags: string[]; label?: string }) {
  if (!tags.length) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {tags.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  );
}

/* Generic hairline list row used across collections. */
export function EntryRow({
  href,
  meta,
  title,
  excerpt,
  aside,
  footer,
  headingLevel = 3,
}: {
  href?: string;
  meta?: React.ReactNode;
  title: string;
  excerpt?: string;
  aside?: React.ReactNode;
  footer?: React.ReactNode;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const content = (
    <>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">{meta}</div>
      <Heading className="font-display mt-2 text-balance text-[1.6rem] leading-[1.18] transition-colors group-hover:text-forest md:text-[1.85rem]">
        {title}
        {href && <ArrowUpRight className="ml-2 inline-block -translate-y-1 opacity-0 transition-opacity group-hover:opacity-100" />}
      </Heading>
      {excerpt && <p className="text-pretty mt-3 max-w-2xl leading-7 text-muted">{excerpt}</p>}
      {footer && <div className="mt-4">{footer}</div>}
    </>
  );
  return (
    <article className="group grid gap-4 border-b border-line py-7 md:grid-cols-[1fr_12rem] md:gap-10 md:py-9">
      <div>
        {href ? (
          <Link href={href} className="block focus-visible:outline-offset-8">
            {content}
          </Link>
        ) : (
          content
        )}
      </div>
      {aside && <div className="md:pt-1 md:text-right">{aside}</div>}
    </article>
  );
}

export function MetricGrid({ metrics }: { metrics: Metric[] }) {
  if (!metrics.length) return null;
  return (
    <dl className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <div key={metric.label} className="border-b border-r border-line p-5 md:p-6">
          <dt className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">{metric.label}</dt>
          <dd className="font-display mt-3 text-[2.1rem] leading-none text-forest">{metric.value}</dd>
          {(metric.before || metric.after) && (
            <dd className="mt-3 font-mono text-xs text-muted">
              {metric.before} → {metric.after}
            </dd>
          )}
          {metric.note && <dd className="mt-2 text-xs text-muted">{metric.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

export function EvidenceBoundary({ children }: { children: React.ReactNode }) {
  return (
    <aside className="border-l-2 border-clay bg-paper-deep/60 px-5 py-4" aria-label="Evidence boundary">
      <p className="eyebrow text-clay">Evidence boundary</p>
      <p className="mt-2 text-sm leading-6 text-ink">{children}</p>
    </aside>
  );
}

export function Workflow({ steps, planned = false }: { steps: { step: string; detail: string }[]; planned?: boolean }) {
  if (!steps.length) return null;
  return (
    <ol className="grid gap-px border border-line bg-line md:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]" aria-label="Workflow">
      {steps.map((item, index) => (
        <li key={item.step} className={`relative bg-paper p-5 ${planned ? "bg-[repeating-linear-gradient(135deg,transparent,transparent_6px,rgba(138,154,123,0.08)_6px,rgba(138,154,123,0.08)_7px)]" : ""}`}>
          <p className="font-mono text-[0.68rem] text-forest">{String(index + 1).padStart(2, "0")}</p>
          <p className="mt-3 font-mono text-sm font-medium">{item.step}</p>
          <p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p>
          {index < steps.length - 1 && (
            <span className="absolute -right-[0.55rem] top-5 z-10 hidden text-sage md:block" aria-hidden="true">→</span>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Prose({ html, lang }: { html: string; lang?: string }) {
  return <div className="prose" lang={lang} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {item.href ? (
              <Link href={item.href} className="hover:text-forest">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
            {index < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
