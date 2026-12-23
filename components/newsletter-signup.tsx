"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { trackEvent } from "./analytics";
import { newsletter } from "@/data/site";

type State = "idle" | "submitting" | "success" | "error";

export function NewsletterSignup({
  variant = "inline",
  source = "unknown",
  tone = "light",
}: {
  variant?: "inline" | "full";
  source?: string;
  tone?: "light" | "dark";
}) {
  const id = useId();
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");
  const [fallback, setFallback] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setState("submitting");
    setMessage("");
    setFallback(false);
    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          firstName: data.get("firstName") ?? "",
          language: data.get("language") ?? "en",
          consent: data.get("consent") === "on",
          website: data.get("website") ?? "",
          source,
          page: window.location.pathname,
        }),
      });
      const result = (await response.json()) as { ok: boolean; message: string; fallback?: string };
      if (result.fallback === "mailto") setFallback(true);
      if (!response.ok || !result.ok) throw new Error(result.message);
      setState("success");
      setMessage(result.message);
      trackEvent("newsletter_signup", { source, language: String(data.get("language") ?? "en") });
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error && error.message ? error.message : "Something went wrong. Please try again.");
    }
  }

  const dark = tone === "dark";
  const field = `min-h-12 w-full rounded-md border bg-transparent px-4 text-base outline-none transition-colors placeholder:text-current/50 ${
    dark ? "border-paper/30 text-paper focus:border-paper" : "border-line text-ink focus:border-forest"
  }`;
  const muted = dark ? "text-paper/70" : "text-muted";

  if (state === "success") {
    return (
      <div role="status" className={`border-l-2 pl-4 ${dark ? "border-sage text-paper" : "border-forest"}`}>
        <p className="font-display text-xl">Almost there.</p>
        <p className={`mt-2 text-sm leading-6 ${muted}`}>{message}</p>
      </div>
    );
  }

  return (
    <form className={dark ? "[color-scheme:dark]" : undefined} onSubmit={onSubmit} noValidate={false} aria-describedby={`${id}-status`}>
      <div className={variant ==="full" ? "grid gap-4 sm:grid-cols-2" : "grid gap-3 sm:grid-cols-[1fr_auto]"}>
        {variant === "full" && (
          <div>
            <label htmlFor={`${id}-name`} className={`eyebrow mb-2 block ${muted}`}>First name (optional)</label>
            <input id={`${id}-name`} name="firstName" type="text" autoComplete="given-name" className={field} />
          </div>
        )}
        <div>
          <label htmlFor={`${id}-email`} className={variant ==="full" ? `eyebrow mb-2 block ${muted}` : "sr-only"}>
            Email address
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={variant === "full" ? "" : "Your email address"}
            className={field}
          />
        </div>
        {variant === "inline" && (
          <button
            type="submit"
            disabled={state === "submitting"}
            className={`min-h-12 rounded-md px-6 text-base font-semibold transition-colors disabled:opacity-60 ${
              dark ? "bg-paper text-forest hover:bg-sage-light" : "bg-forest text-paper hover:bg-forest-soft"
            }`}
          >
            {state === "submitting" ? "Sending…" : "Subscribe"}
          </button>
        )}
      </div>

      <fieldset className={`mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm ${muted}`}>
        <legend className="sr-only">Newsletter language</legend>
        <span className="text-sm" aria-hidden="true">Language</span>
        {[
          ["en", "English"],
          ["de", "Deutsch"],
          ["both", "Both"],
        ].map(([value, label]) => (
          <label key={value} className="inline-flex min-h-8 cursor-pointer items-center gap-2">
            <input type="radio" name="language" value={value} defaultChecked={value === "en"} className={dark ? "accent-sage-light" : "accent-forest"} />
            {label}
          </label>
        ))}
      </fieldset>

      {/* Honeypot: hidden from people, filled by bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label className={`mt-4 flex cursor-pointer items-start gap-3 text-sm leading-6 ${muted}`}>
        <input type="checkbox" name="consent" required className={`mt-1.5 ${dark ? "accent-sage-light" : "accent-forest"}`} />
        <span>
          I agree to receive the weekly newsletter by email. I can unsubscribe at any time. Details in the{" "}
          <Link href="/privacy" className="underline-link">privacy policy</Link>.
        </span>
      </label>

      {variant === "full" && (
        <button
          type="submit"
          disabled={state === "submitting"}
          className="mt-6 min-h-12 rounded-md w-full bg-forest px-6 text-base font-semibold text-paper transition-colors hover:bg-forest-soft disabled:opacity-60 sm:w-auto"
        >
          {state === "submitting" ? "Sending…" : "Subscribe for free"}
        </button>
      )}

      <p id={`${id}-status`} aria-live="polite" className={`mt-3 min-h-5 text-sm ${state ==="error" ? (dark ? "text-amber" : "text-clay") : muted}`}>
        {state === "error" ? message : ""}
        {state === "error" && fallback && (
          <>
            {" "}
            <a href={newsletter.mailtoHref} className="underline-link font-medium">
              Email me to subscribe
            </a>
          </>
        )}
      </p>
    </form>
  );
}
