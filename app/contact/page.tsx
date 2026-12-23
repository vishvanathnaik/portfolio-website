import type { Metadata } from "next";
import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { PageIntro } from "@/components/ui";
import { cv } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Vishvanath Naik in Berlin about roles, projects, research collaborations or the newsletter.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        title="Hiring, or stuck on something?"
        intro="Write to me about a role, a project or something I wrote. Email is the quickest way to reach me."
      />
      <section className="container-shell grid gap-12 border-t border-line pt-8 md:grid-cols-[16rem_1fr] md:gap-16">
        <div>
          <p className="eyebrow text-forest">Location</p>
          <p className="font-display mt-2 text-2xl">Berlin, Germany</p>
          <p className="mt-2 text-muted">Open to relocation</p>
          <a href={cv.href} download={cv.fileName} className="mt-6 inline-flex min-h-12 items-center rounded-md bg-forest px-6 font-semibold text-paper transition-colors hover:bg-forest-soft">
            Download my résumé
          </a>
          <p className="mt-6 text-[0.95rem] leading-7 text-muted">
            Working with a team? See <Link href="/services" className="underline-link text-ink">services</Link>.
          </p>
        </div>
        <ContactLinks stacked />
      </section>
    </>
  );
}
