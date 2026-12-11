import { newsletter } from "@/data/writing";
import { ArrowUpRight } from "./icons";

export function SubscribeBox({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div className={`rounded-[2rem] p-8 md:p-12 ${dark ? "bg-forest text-paper" : "bg-mint text-ink"}`}>
      <p className={`eyebrow ${dark ? "text-lime" : "text-leaf"}`}>Subscribe</p>
      <h2 className="mt-4 max-w-2xl text-balance text-3xl font-medium leading-tight tracking-[-0.03em] md:text-4xl">
        Get the next issue of {newsletter.name} in your inbox.
      </h2>
      <p className={`mt-4 max-w-xl leading-7 ${dark ? "text-paper/75" : "text-muted"}`}>
        One idea per issue, with pictures. Send me a quick email and I&apos;ll add you to the list. No spam, and you can leave whenever you like.
      </p>
      <a
        href={newsletter.subscribeHref}
        className={`mt-8 inline-flex min-h-12 items-center gap-3 rounded-full px-6 font-mono text-sm font-medium transition-colors ${
          dark ? "bg-lime text-forest hover:bg-paper" : "bg-leaf text-paper hover:bg-forest"
        }`}
      >
        Subscribe by email <ArrowUpRight />
      </a>
    </div>
  );
}
