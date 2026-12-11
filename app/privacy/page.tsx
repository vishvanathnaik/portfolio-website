import type { Metadata } from "next";
import { legal } from "@/data/legal";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How vishvanathnaik.com handles personal data: hosting, newsletter (Brevo) and consent-based analytics.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="container-shell pb-8 pt-16 md:pt-24">
      <p className="eyebrow text-forest">Legal · Datenschutz</p>
      <h1 className="font-display mt-5 text-[clamp(2.4rem,5vw,4rem)] leading-[1.05]">Privacy</h1>
      <p className="mt-4 font-mono text-xs text-muted">Last updated {legal.updated}</p>
      <div className="prose mt-10 border-t border-ink pt-8">
        <p>
          This is a personal website. I collect as little data as possible. The controller under the GDPR is {legal.name}; contact{" "}
          <a href={`mailto:${legal.email}`}>{legal.email}</a> (full address in the <a href="/impressum">Impressum</a>).
        </p>

        <h2>Hosting</h2>
        <p>
          The site is hosted by Vercel Inc. When you visit, the server processes technical data such as your IP address, browser and the page requested, to deliver the site and keep it secure (Art. 6(1)(f) GDPR). Vercel may process data in the USA under the EU–US Data Privacy Framework.
        </p>

        <h2>Newsletter</h2>
        <p>
          If you subscribe, I store your email address, optional first name, language preference, and a record of your consent (time, page and consent-text version). Emails are sent with Brevo (Sendinblue GmbH, Berlin). Subscription uses double opt-in: nothing is sent until you confirm. The legal basis is your consent (Art. 6(1)(a) GDPR). You can unsubscribe at any time with the link in every email, and I’ll delete your data from the list.
        </p>
        <p>Brevo may record whether emails are opened and which links are clicked, so I can see which topics are useful. These statistics are not used for anything else.</p>

        <h2>Analytics</h2>
        <p>
          With your consent only, the site uses Google Analytics 4 (Google Ireland Ltd.) to understand which pages are read and how people find them, with IP anonymisation. Nothing is loaded until you click “Accept”. You can withdraw consent at any time through “Cookie settings” in the footer. Legal basis: Art. 6(1)(a) GDPR and § 25(1) TDDDG.
        </p>

        <h2>Fonts</h2>
        <p>All fonts are hosted on this site. No requests are made to Google Fonts or other font services.</p>

        <h2>Your rights</h2>
        <p>
          You have the right to access, correct, delete or restrict the processing of your data, to data portability, to object, and to withdraw consent at any time. You may also complain to a data-protection authority, for example the Berlin Commissioner for Data Protection and Freedom of Information.
        </p>
      </div>
    </section>
  );
}
