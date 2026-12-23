import Link from "next/link";
import type { GardenStatus, LabStatus, Metric } from "@/lib/content";
import { ArrowRight, ArrowUpRight, GrowthGlyph } from "./icons";

/* Page intro: title and standfirst. The active nav item says which section you are in. */
export function PageIntro({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="container-shell pb-12 pt-16 md:pb-16 md:pt-24">
        <h1 className="font-display max-w-4xl text-balance text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.04]">{title}</h1>
        {intro && <p className="text-pretty mt-6 max-w-2xl text-lg leading-8 text-muted md:text-xl md:leading-9">{intro}</p>}
        {children}
    </header>
  );
}

/* Section heading with an optional link to the full collection. */
export function SectionHead({
  id,
  title,
  action,
}: {
  id?: string;
  title: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 id={id} className="font-display max-w-2xl text-balance text-[clamp(1.6rem,2.7vw,2.25rem)] leading-tight">
          {title}
        </h2>
      </div>
      {action && (
        <Link href={action.href} className="editorial-link w-fit shrink-0 text-sm font-medium">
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
  const color = stage === "evergreen" ? "text-forest" : stage === "growing" ? "text-forest-soft" : stage === "seedling" ? "text-clay" : "text-muted";
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm ${color}`}>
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
  return <span className={`inline-flex items-center rounded border px-2 py-0.5 text-sm ${style}`}>{labLabel[status]}</span>;
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex rounded bg-paper-deep px-2 py-0.5 text-sm text-muted">{children}</span>;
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
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">{meta}</div>
      <Heading className="font-display mt-2 text-balance text-[1.35rem] leading-[1.22] transition-colors group-hover:text-forest md:text-[1.6rem]">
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

/** Leading number of a figure such as "14.60 min" or "$406K". */
function leadingNumber(text?: string) {
  const match = text?.match(/[\d.]+/);
  return match ? Number(match[0]) : undefined;
}

/* Before and after as two bars on one scale. */
export function BeforeAfter({ before, after }: { before: string; after: string }) {
  const b = leadingNumber(before);
  const a = leadingNumber(after);
  if (!a || !b) return null;
  const max = Math.max(a, b);
  return (
    <dl className="tnum grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 text-[0.95rem]">
      {(
        [
          ["Before", before, b, "bg-sage"],
          ["After", after, a, "bg-forest"],
        ] as const
      ).map(([label, text, value, color]) => (
        <div key={label} className="contents">
          <dt className="text-muted">{label}</dt>
          <dd className="flex items-center gap-3">
            <span className="flex-1">
              <span className={`block h-3 rounded-sm ${color}`} style={{ width: `${(value / max) * 100}%` }} aria-hidden="true" />
            </span>
            <span className="min-w-[7.5ch] whitespace-nowrap font-medium">{text}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function MetricGrid({ metrics }: { metrics: Metric[] }) {
  if (!metrics.length) return null;
  return (
    <ul className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr))]">
      {metrics.map((metric) => (
        <li key={metric.label} className="flex flex-col rounded-lg bg-paper-deep p-5 md:p-6">
          <p className="text-muted">{metric.label}</p>
          <p className="font-display tnum mt-2 text-[2rem] leading-tight text-forest">{metric.value}</p>
          {metric.before && metric.after && (
            <div className="mt-5">
              <BeforeAfter before={metric.before} after={metric.after} />
            </div>
          )}
          {metric.note && <p className="mt-2 text-sm text-muted">{metric.note}</p>}
        </li>
      ))}
    </ul>
  );
}

/* Compact figures for use beside a case-study model. */
export function MetricList({ metrics }: { metrics: Metric[] }) {
  return (
    <ul>
      {metrics.map((metric) => (
        <li key={metric.label} className="border-t border-line py-4">
          <p className="text-muted">{metric.label}</p>
          <p className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4">
            <span className="font-display tnum text-2xl leading-snug text-forest">{metric.value}</span>
            {metric.before && metric.after && (
              <span className="tnum text-[0.95rem]">
                {metric.before} to {metric.after}
              </span>
            )}
          </p>
          {metric.note && <p className="mt-1 text-sm text-muted">{metric.note}</p>}
        </li>
      ))}
    </ul>
  );
}

export function EvidenceBoundary({ children }: { children: React.ReactNode }) {
  return (
    <aside className="rounded-lg bg-paper-deep px-5 py-4" aria-label="What this is based on">
      <p className="eyebrow text-ink">What this is based on</p>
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
          <p className="text-sm text-forest">{String(index + 1).padStart(2, "0")}</p>
          <p className="mt-3 text-sm font-medium">{item.step}</p>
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
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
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
