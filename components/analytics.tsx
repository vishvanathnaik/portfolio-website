"use client";

import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const STORAGE_KEY = "vn-consent-v1";

type Consent = "granted" | "denied" | null;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const listeners = new Set<() => void>();

function readConsent(): Consent {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function writeConsent(value: Exclude<Consent, null>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    /* storage unavailable: consent lasts for this page view only */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function useConsent() {
  return useSyncExternalStore(subscribe, readConsent, () => "denied" as Consent);
}

/** Send a GA4 event. No-op until the visitor has consented and GA is configured. */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", name, params);
}

export function openConsentSettings() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
  listeners.forEach((listener) => listener());
}

/** Tracks scroll depth on article pages (25/50/75/100%). */
export function ReadDepth({ slug, category }: { slug: string; category: string }) {
  useEffect(() => {
    const sent = new Set<number>();
    const onScroll = () => {
      const doc = document.documentElement;
      const pct = ((window.scrollY + window.innerHeight) / doc.scrollHeight) * 100;
      for (const mark of [25, 50, 75, 100]) {
        if (pct >= mark - 2 && !sent.has(mark)) {
          sent.add(mark);
          trackEvent("article_read_depth", { slug, category, percent: mark });
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug, category]);
  return null;
}

export function Analytics() {
  const consent = useConsent();
  const pathname = usePathname();
  useEffect(() => {
    if (consent === "granted" && window.gtag && GA_ID) {
      window.gtag("config", GA_ID, { page_path: pathname });
    }
  }, [consent, pathname]);

  if (!GA_ID) return null;

  return (
    <>
      {consent === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {consent === null && (
        <div
          role="dialog"
          aria-label="Analytics consent"
          className="no-print fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl border border-line bg-paper p-5 shadow-[0_8px_30px_rgba(35,37,31,0.12)] sm:bottom-5"
        >
          <p className="text-sm leading-6 text-ink">
            May I use Google Analytics to understand which pieces people read? Nothing loads unless you agree.{" "}
            <Link href="/privacy" className="underline-link">Privacy</Link>
          </p>
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => writeConsent("granted")} className="min-h-11 bg-forest px-5 font-mono text-xs uppercase tracking-[0.1em] text-paper hover:bg-forest-soft">
              Accept
            </button>
            <button type="button" onClick={() => writeConsent("denied")} className="min-h-11 border border-line px-5 font-mono text-xs uppercase tracking-[0.1em] hover:border-ink">
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
