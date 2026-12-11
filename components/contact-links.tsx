import { siteLinks } from "@/data/site";
import { ArrowUpRight } from "./icons";

export function ContactLinks({ stacked = false }: { stacked?: boolean }) {
  return (
    <ul className={stacked ? "border-t border-line" : "flex flex-wrap gap-x-8 gap-y-4"}>
      {siteLinks.map((link) => (
        <li key={link.label} className={stacked ? "border-b border-line" : ""}>
          <a
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            className={stacked ? "group flex min-h-16 items-center justify-between gap-4 font-display text-2xl hover:text-forest" : "editorial-link font-mono text-sm font-medium"}
          >
            {link.label}
            {stacked && link.label === "Email" && <span className="hidden font-mono text-xs text-muted sm:inline">naik.vishvanath.17@gmail.com</span>}
            <ArrowUpRight />
          </a>
        </li>
      ))}
    </ul>
  );
}
