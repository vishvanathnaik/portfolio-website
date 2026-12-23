import type { Metadata } from "next";
import { legal, legalComplete } from "@/data/legal";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Legal notice (Impressum) for vishvanathnaik.com.",
  alternates: { canonical: "/impressum" },
  robots: { index: false },
};

export default function ImpressumPage() {
  return (
    <section className="container-shell pb-8 pt-16 md:pt-24">
      <p className="eyebrow text-forest">Legal</p>
      <h1 className="font-display mt-5 text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.05]">Impressum</h1>
      <div className="prose mt-10 border-t border-line pt-8" lang="de">
        <h2>Angaben gemäß § 5 DDG</h2>
        {legalComplete ? (
          <p>
            {legal.name}
            <br />
            {legal.street}
            <br />
            {legal.city}
            <br />
            {legal.country}
          </p>
        ) : (
          <p>
            {legal.name}
            <br />
            Berlin, {legal.country}
            <br />
            <em>Postanschrift folgt.</em>
          </p>
        )}
        <h2>Kontakt</h2>
        <p>
          E-Mail: <a href={`mailto:${legal.email}`}>{legal.email}</a>
          {legal.phone && (
            <>
              <br />
              Telefon: {legal.phone}
            </>
          )}
        </p>
        <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <p>{legal.name}, Anschrift wie oben.</p>
        <h2>Haftung für Links</h2>
        <p>
          Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen Einfluss habe. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich.
        </p>
      </div>
    </section>
  );
}
