import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-shell flex min-h-[65svh] flex-col justify-center py-24">
      <p className="eyebrow text-forest">404 · Not found</p>
      <h1 className="font-display mt-5 max-w-3xl text-balance text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.04]">This path hasn’t grown yet.</h1>
      <p className="mt-6 max-w-lg text-lg leading-8 text-muted">The page may have moved in the redesign, or it’s still a seedling.</p>
      <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-[0.1em]">
        <li><Link href="/" className="editorial-link">Home</Link></li>
        <li><Link href="/writing" className="editorial-link">Writing</Link></li>
        <li><Link href="/work" className="editorial-link">Work</Link></li>
        <li><Link href="/field-notes" className="editorial-link">Field notes</Link></li>
      </ul>
    </section>
  );
}
