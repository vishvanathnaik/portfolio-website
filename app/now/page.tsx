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
  ["Looking for", "My next role in operations, program management, supply chain or analytics. Berlin, or somewhere new."],
  ["Building", "The World We Build, a weekly newsletter in English and German, and the research pipeline behind it."],
  ["Learning", "German (A2, working toward B1) and digital marketing, with a HubSpot Academy course and real projects."],
  ["Just finished", "Three months in parcel operations at GLS, and the McKinsey Forward Program."],
  ["Reading", "Energy, economics, organisations and sustainability."],
];

export default function NowPage() {
  return (
    <>
      <PageIntro title="What I’m doing now" intro={`Updated ${updated}. A snapshot, in the spirit of nownownow.com.`} />
      <section className="container-shell border-t border-line">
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
