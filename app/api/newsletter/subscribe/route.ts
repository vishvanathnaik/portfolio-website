import { NextResponse } from "next/server";

/**
 * Newsletter signup → Brevo double opt-in.
 *
 * Required env (server-only):
 *   BREVO_API_KEY            API v3 key
 *   BREVO_LIST_ID_EN         list for English readers
 *   BREVO_LIST_ID_DE         list for German readers
 *   BREVO_DOI_TEMPLATE_ID    double opt-in confirmation template id
 * Optional:
 *   BREVO_DOI_REDIRECT_URL   where Brevo sends people after confirming (default: /newsletter/confirm?status=confirmed)
 *
 * Consent is recorded on the contact as attributes (CONSENT_AT, CONSENT_SOURCE, CONSENT_TEXT_VERSION, LANGUAGE).
 * Brevo itself stores the opt-in confirmation event and handles unsubscribes and preference changes.
 */

const CONSENT_TEXT_VERSION = "2026-12-v1";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Basic in-memory rate limit (per server instance). Good enough to stop casual abuse.
const hits = new Map<string, { count: number; reset: number }>();
function rateLimited(key: string) {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + 10 * 60_000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 5;
}

type Body = {
  email?: unknown;
  firstName?: unknown;
  language?: unknown;
  consent?: unknown;
  website?: unknown;
  source?: unknown;
  page?: unknown;
};

function json(ok: boolean, message: string, status = 200, extra: Record<string, unknown> = {}) {
  return NextResponse.json({ ok, message, ...extra }, { status });
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return json(false, "Invalid request.", 400);
  }

  // Honeypot: pretend success so bots learn nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return json(true, "Please check your inbox to confirm your subscription.");
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const firstName = String(body.firstName ?? "").trim().slice(0, 80);
  const language = ["en", "de", "both"].includes(String(body.language)) ? String(body.language) : "en";
  const source = String(body.source ?? "unknown").slice(0, 80);
  const page = String(body.page ?? "").slice(0, 200);

  if (!EMAIL.test(email) || email.length > 254) return json(false, "Please enter a valid email address.", 400);
  if (body.consent !== true) return json(false, "Please tick the consent box so I'm allowed to email you.", 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) return json(false, "Too many attempts. Please try again in a few minutes.", 429);

  const apiKey = process.env.BREVO_API_KEY;
  const templateId = Number(process.env.BREVO_DOI_TEMPLATE_ID);
  const listEn = Number(process.env.BREVO_LIST_ID_EN);
  const listDe = Number(process.env.BREVO_LIST_ID_DE);

  if (!apiKey || !templateId || !listEn) {
    console.warn("[newsletter] Brevo is not configured; signup not stored.", { source });
    return json(false, "Form signups aren't switched on yet. You can subscribe by email instead:", 503, { fallback: "mailto" });
  }

  const includeListIds = language === "de" ? [listDe || listEn] : language === "both" ? [listEn, listDe].filter(Boolean) : [listEn];
  const origin = new URL(request.url).origin;
  const redirectionUrl = process.env.BREVO_DOI_REDIRECT_URL ?? `${origin}/newsletter/confirm?status=confirmed`;

  try {
    const response = await fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
      method: "POST",
      headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        email,
        includeListIds,
        templateId,
        redirectionUrl,
        attributes: {
          ...(firstName ? { FIRSTNAME: firstName } : {}),
          LANGUAGE: language,
          CONSENT_AT: new Date().toISOString(),
          CONSENT_SOURCE: `${source}${page ? ` ${page}` : ""}`,
          CONSENT_TEXT_VERSION,
        },
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (response.status === 201 || response.status === 204) {
      return json(true, "Please check your inbox and click the confirmation link. You're only subscribed once you confirm.");
    }

    const detail = await response.text();
    console.error("[newsletter] Brevo error", response.status, detail.slice(0, 300));
    if (response.status === 400 && /already/i.test(detail)) {
      return json(true, "You may already be subscribed — check your inbox for a confirmation link.");
    }
    return json(false, "Something went wrong on my side. Please try again later.", 502);
  } catch (error) {
    console.error("[newsletter] Brevo request failed", error);
    return json(false, "Couldn't reach the newsletter service. Please try again later.", 502);
  }
}
