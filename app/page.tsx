import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { EntryRow, GrowthBadge, LabBadge, SectionHead, Tag } from "@/components/ui";
import { site, siteLinks } from "@/data/site";
import { formatDate, getArticles, getLab, getNotes, getPlannedArticles, getWork } from "@/lib/content";

export const metadata = { alternates: { canonical: "/" } };

const exploring = [
  {
    title: "Sustainability & climate innovation",
    detail: "Which climate technologies and business models actually scale — and what the system around them has to change.",
  },
  {
    title: "Industrial systems & economics",
    detail: "Energy transitions, circular economy and resource-led development, read as systems with constraints and feedback loops.",
  },
  {
    title: "Technology & automation",
    detail: "Practical AI in operations and marketing, built small and documented honestly.",
  },
  {
    title: "Mind & conscious living",
    detail: "Mindfulness, philosophy and psychology — the human side of building a more sustainable life.",
  },
];

export default function Home() {
  const articles = getArticles().slice(0, 3);
  const planned = getPlannedArticles();
  const work = getWork().filter((w) => w.featured).slice(0, 3);
  const notes = getNotes().slice(0, 3);
  const lab = getLab().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="container-shell grid gap-14 pb-20 pt-16 md:pt-24 lg:grid-cols-[1fr_18rem] lg:gap-20 lg:pb-28">
        <Reveal>
          <p className="eyebrow text-forest">Vishvanath Naik · Berlin</p>
          <h1 className="font-display mt-6 max-w-4xl text-balance text-[clamp(2.6rem,6.5vw,5.6rem)] leading-[1.02]">
            Exploring sustainability, technology and the <em className="text-forest">systems</em> that shape our world.
          </h1>
          <p className="text-pretty mt-8 max-w-2xl text-lg leading-8 text-muted md:text-xl md:leading-9">{site.supporting}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/writing" className="inline-flex min-h-12 items-center gap-3 bg-forest px-6 font-mono text-xs font-medium uppercase tracking-[0.1em] text-paper transition-colors hover:bg-forest-soft">
              Read the writing <ArrowRight />
            </Link>
            <Link href="/work" className="editorial-link font-mono text-xs font-medium uppercase tracking-[0.1em]">
              See the work <ArrowRight />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:pt-3">
          <aside className="border-t border-ink pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="eyebrow text-muted">In short</p>
            <dl className="mt-5 space-y-4 text-[0.95rem] leading-6">
              <div>
                <dt className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">Education</dt>
                <dd>B.Tech Chemical Engineering, NITK Surathkal</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">Experience</dt>
                <dd>Program management in fintech; frontline operations in quick commerce</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">Writing about</dt>
                <dd>Sustainability, economics, technology, conscious living</dd>
              </div>
            </dl>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5">
              {siteLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="editorial-link font-mono text-xs"
                  >
                    {link.label} <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </section>

      {/* Exploring */}
      <section className="border-y border-line bg-paper-deep py-20 md:py-24" aria-labelledby="exploring">
        <div className="container-shell">
          <Reveal>
            <p className="eyebrow text-forest">Currently exploring</p>
            <h2 id="exploring" className="sr-only">Areas I am currently exploring</h2>
          </Reveal>
          <div className="mt-8 grid gap-x-10 md:grid-cols-2 lg:grid-cols-4">
            {exploring.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="border-t border-ink/70 py-6">
                  <p className="font-mono text-[0.7rem] text-forest">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="font-display mt-3 text-xl leading-snug">{item.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-7 text-muted">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Writing */}
      <section className="container-shell py-20 md:py-28" aria-labelledby="home-writing">
        <Reveal>
          <SectionHead id="home-writing" label="Writing" title="Essays on sustainability, systems and how we live." action={{ label: "All writing", href: "/writing" }} />
        </Reveal>
        {articles.length > 0 ? (
          <div>
            {articles.map((article) => (
              <EntryRow
                key={article.slug}
                href={`/writing/${article.slug}`}
                meta={
                  <>
                    <span className="text-forest">{article.category}</span>
                    <span>{formatDate(article.date)}</span>
                    <span>{article.readingMinutes} min read</span>
                  </>
                }
                title={article.title}
                excerpt={article.subtitle ?? article.excerpt}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 grid gap-10 md:grid-cols-[16rem_1fr]">
            <p className="text-[0.95rem] leading-7 text-muted">
              The first essays are on the desk. Subscribe to the newsletter to get them as they’re published.
            </p>
            <ul>
              {planned.map((article) => (
                <li key={article.slug} className="border-b border-line py-5 first:pt-0">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">
                    <span className="text-forest">{article.category}</span> · In progress
                  </p>
                  <p className="font-display mt-2 text-xl leading-snug md:text-2xl">{article.title}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Work */}
      <section className="bg-forest py-20 text-paper md:py-28" aria-labelledby="home-work">
        <div className="container-shell">
          <Reveal>
            <div className="flex flex-col gap-4 border-t border-paper/60 pt-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow text-sage-light/80">Selected work</p>
                <h2 id="home-work" className="font-display mt-3 max-w-2xl text-balance text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">
                  Evidence-led case studies in operations, programs and strategy.
                </h2>
              </div>
              <Link href="/work" className="editorial-link w-fit font-mono text-xs font-medium uppercase tracking-[0.1em]">
                All work <ArrowRight />
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-px bg-paper/15 md:grid-cols-3">
            {work.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.06} className="bg-forest">
                <Link href={`/work/${item.slug}`} className="group flex h-full flex-col py-6 md:px-6 md:first:pl-0">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-sage-light/70">
                    {item.kind} · {item.year}
                  </p>
                  <h3 className="font-display mt-4 text-balance text-2xl leading-snug group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-7 text-paper/75">{item.summary}</p>
                  {(() => {
                    const m = item.metrics.find((x) => x.before || x.after);
                    return m ? (
                      <p className="mt-6 border-t border-paper/20 pt-4">
                        <span className="font-display text-3xl">{m.value}</span>
                        <span className="ml-3 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-paper/65">{m.label}</span>
                      </p>
                    ) : (
                      <p className="mt-6 border-t border-paper/20 pt-4 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-paper/65">{item.domains.slice(0, 3).join(" · ")}</p>
                    );
                  })()}
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Field notes + Lab */}
      <section className="container-shell grid gap-16 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <SectionHead label="Field notes" title="Small pieces, loosely joined." action={{ label: "The garden", href: "/field-notes" }} />
          </Reveal>
          <ul>
            {notes.map((note) => (
              <li key={note.slug} className="border-b border-line">
                <Link href={`/field-notes/${note.slug}`} className="group block py-6">
                  <div className="flex items-center justify-between gap-4">
                    <GrowthBadge stage={note.growth} />
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-muted">{note.type}</span>
                  </div>
                  <p className="font-display mt-3 text-xl leading-snug group-hover:text-forest">{note.title}</p>
                  <p className="mt-2 text-[0.95rem] leading-7 text-muted">{note.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Reveal>
            <SectionHead label="Systems lab" title="Things I'm building, labelled honestly." action={{ label: "The lab", href: "/systems-lab" }} />
          </Reveal>
          <ul>
            {lab.map((item) => (
              <li key={item.slug} className="border-b border-line">
                <Link href={`/systems-lab/${item.slug}`} className="group block py-6">
                  <LabBadge status={item.labStatus} />
                  <p className="font-display mt-3 text-xl leading-snug group-hover:text-forest">{item.title}</p>
                  <p className="mt-2 text-[0.95rem] leading-7 text-muted">{item.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.stack.slice(0, 4).map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
