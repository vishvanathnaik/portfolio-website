import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { newsletter } from "@/data/site";
import { formatDate, getIssues } from "@/lib/content";

export const metadata: Metadata = {
  title: "The World We Build — Newsletter",
  description:
    "The World We Build: a weekly newsletter in English and German about the systems, money and habits that decide what kind of world we end up with.",
  alternates: { canonical: "/newsletter" },
};

const themes = [
  ["Climate & sustainability innovation", "Technologies and ideas worth understanding, and what it would take for them to scale."],
  ["Sustainable business & society", "Companies, cities and policy — especially in Germany and Europe."],
  ["Mindfulness & meditation", "Attention as a practice, not a productivity hack."],
  ["Conscious & slow living", "Living and consuming more deliberately."],
  ["Psychology & philosophy", "Old and new thinking on how we choose and how we live."],
  ["Holistic wellbeing", "The human side of a sustainable life."],
];

export default function NewsletterPage() {
  const issues = getIssues();
  return (
    <>
      <section className="container-shell grid gap-14 pb-16 pt-16 md:pt-24 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow text-forest">Newsletter · weekly · English & Deutsch</p>
          <h1 className="font-display mt-5 max-w-3xl text-balance text-[clamp(2.75rem,6vw,5rem)] leading-[1.02]">{newsletter.name}</h1>
          <p className="text-pretty mt-6 max-w-xl font-display text-2xl leading-snug text-forest md:text-[1.7rem]">{newsletter.tagline}</p>
          <p className="text-pretty mt-6 max-w-xl text-lg leading-8 text-muted">
            For curious, innovation-minded readers in Germany and across Europe. Each issue takes a single idea, asks a question about it, and follows it through to something you can actually use.
          </p>
          <p className="mt-6 max-w-xl text-[0.95rem] leading-7 text-muted">
            Written in English; German editions follow as translations are ready. Choose either — or both.
          </p>
        </div>
        <div className="border-t border-ink pt-6 lg:mt-3">
          <p className="font-display text-2xl">Subscribe</p>
          <p className="mt-2 text-sm leading-6 text-muted">Free. You’ll get a confirmation email first (double opt-in).</p>
          <div className="mt-6">
            <NewsletterSignup variant="full" source="newsletter-page" />
          </div>
        </div>
      </section>

      <section className="container-shell pb-16" aria-labelledby="format">
        <h2 id="format" className="eyebrow border-t border-ink pt-5 text-forest">How every issue works</h2>
        <ol className="mt-6 grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {newsletter.format.map((step, i) => (
            <li key={step.label} className="bg-paper py-5 sm:p-5">
              <p className="font-mono text-[0.7rem] text-forest">0{i + 1}</p>
              <p className="font-display mt-2 text-xl">{step.label}</p>
              <p className="mt-1 text-[0.95rem] leading-6 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-paper-deep py-16 md:py-20" aria-labelledby="themes">
        <div className="container-shell">
          <h2 id="themes" className="eyebrow text-forest">What it covers</h2>
          <ul className="mt-6 grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
            {themes.map(([t, d]) => (
              <li key={t} className="border-t border-ink/70 py-5">
                <p className="font-display text-xl">{t}</p>
                <p className="mt-2 text-[0.95rem] leading-7 text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-shell mt-16 md:mt-20" aria-labelledby="archive">
        <div className="border-t border-ink pt-5">
          <h2 id="archive" className="eyebrow text-forest">Archive</h2>
        </div>
        {issues.length > 0 ? (
          <ul>
            {issues.map((issue) => (
              <li key={issue.slug} className="border-b border-line">
                <Link href={`/newsletter/${issue.slug}`} className="group grid gap-2 py-6 md:grid-cols-[10rem_1fr_10rem] md:gap-10">
                  <span className="font-mono text-xs text-forest">No. {String(issue.issue).padStart(3, "0")}</span>
                  <span>
                    <span className="font-display block text-2xl leading-snug group-hover:text-forest">{issue.title}</span>
                    <span className="mt-1 block text-[0.95rem] leading-7 text-muted">{issue.intro}</span>
                  </span>
                  <span className="font-mono text-xs text-muted md:text-right">
                    {formatDate(issue.date, issue.lang)} · {issue.lang.toUpperCase()}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 max-w-xl text-muted">The first issue hasn’t gone out yet. Subscribe above and it’ll be in your inbox; the archive will appear here.</p>
        )}
      </section>
    </>
  );
}
