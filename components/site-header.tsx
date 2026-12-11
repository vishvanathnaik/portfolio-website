"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { primaryNav } from "@/data/site";
import { MenuIcon } from "./icons";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header role="banner" className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-sm">
      <nav className="container-shell flex h-16 items-center justify-between gap-6 md:h-[4.5rem]" aria-label="Primary">
        <Link href="/" className="group flex items-baseline gap-2" aria-label="Vishvanath Naik, home">
          <span className="font-display text-[1.35rem] leading-none tracking-[-0.02em]">Vishvanath Naik</span>
          <span className="hidden font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted sm:inline">Berlin</span>
        </Link>

        <ul className="hidden items-center gap-6 lg:flex">
          {primaryNav.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] transition-colors hover:text-forest ${active ? "text-ink" : "text-muted"}`}
                >
                  {link.label}
                  {active && <span className="absolute inset-x-0 -bottom-[1.2rem] h-px bg-forest" aria-hidden="true" />}
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="/newsletter"
              aria-current={isActive(pathname, "/newsletter") ? "page" : undefined}
              className="inline-flex min-h-10 items-center border border-forest bg-forest px-4 font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-paper transition-colors hover:bg-forest-soft"
            >
              Newsletter
            </Link>
          </li>
        </ul>

        <button
          className="-mr-2 grid h-11 w-11 place-items-center lg:hidden"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <MenuIcon open={open} />
        </button>
      </nav>

      <div id="mobile-navigation" hidden={!open} className="border-t border-line bg-paper lg:hidden">
        <ul className="container-shell py-3">
          {[{ label: "Home", href: "/" }, ...primaryNav, { label: "Newsletter", href: "/newsletter" }].map((link) => {
            const active = link.href === "/" ? pathname === "/" : isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className="flex min-h-12 items-center justify-between border-b border-line font-display text-xl last:border-0"
                >
                  {link.label}
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
