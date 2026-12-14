import Link from "next/link";
import { footerColumns, newsletter, site, siteLinks } from "@/data/site";
import { NewsletterSignup } from "./newsletter-signup";
import { ConsentSettingsButton } from "./consent-settings-button";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-forest text-paper md:mt-32">
      <div className="container-shell grid gap-14 py-16 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <div>
          <p className="eyebrow text-sage-light/80">{newsletter.name} · weekly newsletter</p>
          <h2 className="font-display mt-4 max-w-md text-balance text-3xl leading-tight md:text-4xl">
            Sustainability, systems and slower living — in English and German.
          </h2>
          <p className="mt-4 max-w-md text-paper/75">
            One considered email a week: climate innovation, sustainable business, and notes on living well. No spam; unsubscribe any time.
          </p>
          <div className="mt-8 max-w-lg">
            <NewsletterSignup source="footer" tone="dark" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="eyebrow text-sage-light/70">{column.title}</p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="editorial-link text-[0.95rem] text-paper/85 hover:text-paper">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 sm:col-span-3">
            <p className="eyebrow text-sage-light/70">Elsewhere</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {siteLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="editorial-link text-[0.95rem] text-paper/85 hover:text-paper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-paper/15">
        <div className="container-shell flex flex-col gap-3 py-6 font-mono text-[0.7rem] text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name} · Written and built in Berlin</p>
          <div className="flex gap-5">
            <ConsentSettingsButton />
            <a href="#main-content" className="hover:text-paper">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
