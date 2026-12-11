"use client";

import { useState } from "react";
import { trackEvent } from "./analytics";

export function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: "Bluesky", href: `https://bsky.app/intent/compose?text=${t}%20${u}` },
    { label: "Email", href: `mailto:?subject=${t}&body=${u}` },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      trackEvent("share", { method: "copy_link", item_id: url });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div>
      <p className="eyebrow text-muted">Share</p>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              onClick={() => trackEvent("share", { method: link.label, item_id: url })}
              className="editorial-link"
            >
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={copy} className="editorial-link" aria-live="polite">
            {copied ? "Copied" : "Copy link"}
          </button>
        </li>
      </ul>
    </div>
  );
}
