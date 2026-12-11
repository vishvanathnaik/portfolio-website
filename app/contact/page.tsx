import type { Metadata } from "next";
import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Vishvanath Naik in Berlin about roles, projects, research collaborations or the newsletter.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        label="Contact"
        title="Let's talk about a useful question."
        intro="Roles, project work, research collaborations, or a reply to something I wrote — email or LinkedIn is the most reliable way to reach me."
      />
      <section className="container-shell grid gap-12 border-t border-ink pt-8 md:grid-cols-[16rem_1fr] md:gap-16">
        <div>
          <p className="eyebrow text-forest">Location</p>
          <p className="font-display mt-2 text-2xl">Berlin, Germany</p>
          <p className="mt-6 text-[0.95rem] leading-7 text-muted">
            Working with a team? See <Link href="/services" className="underline-link text-ink">services</Link>.
          </p>
        </div>
        <ContactLinks stacked />
      </section>
    </>
  );
}
