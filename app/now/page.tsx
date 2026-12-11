import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Now",
  description: "What Vishvanath Naik is working on, investigating and reading right now.",
  alternates: { canonical: "/now" },
};

// Update this list and the date whenever things change.
const updated = "December 2026";
const now = [
  ["Building", "This site: turning a portfolio into a lasting home for case studies, essays, field notes and a bilingual newsletter."],
  ["Investigating", "Case studies that link customer insight and operations decisions to business results."],
  ["Reading", "Energy, economics, organisations, sustainability and clear explanation."],
  ["Learning", "German (towards B1), Power BI, and digital marketing by building real projects."],
  ["Looking for", "Conversations and roles where systems thinking, operational judgement and commercial curiosity work together."],
];

export default function NowPage() {
  return (
    <>
      <PageIntro label={`Now · updated ${updated}`} title="What I'm doing now." intro="A snapshot, in the spirit of nownownow.com. If it's out of date, that's a sign I've been busy." />
      <section className="container-shell border-t border-ink">
        <dl>
          {now.map(([k, v]) => (
            <div key={k} className="grid gap-2 border-b border-line py-7 md:grid-cols-[16rem_1fr] md:gap-16">
              <dt className="eyebrow pt-2 text-forest">{k}</dt>
              <dd className="font-display max-w-2xl text-2xl leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
