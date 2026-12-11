import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Subscription confirmed",
  robots: { index: false },
};

export default async function ConfirmPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const confirmed = status === "confirmed";
  return (
    <section className="container-shell flex min-h-[60svh] flex-col justify-center py-24">
      <p className="eyebrow text-forest">Newsletter</p>
      <h1 className="font-display mt-5 max-w-3xl text-balance text-[clamp(2.4rem,5vw,4rem)] leading-[1.05]">
        {confirmed ? "You're in. Thank you." : "Check your inbox."}
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
        {confirmed
          ? "Your subscription is confirmed. The next issue will arrive in your inbox. You can unsubscribe or change your language from the link at the bottom of every email."
          : "I've sent you a confirmation link. Click it to finish subscribing — nothing is sent until you do."}
      </p>
      <Link href="/writing" className="editorial-link mt-8 w-fit font-mono text-xs uppercase tracking-[0.1em]">
        Read the latest writing →
      </Link>
    </section>
  );
}
