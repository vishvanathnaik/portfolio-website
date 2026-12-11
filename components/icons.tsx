type IconProps = React.SVGProps<SVGSVGElement>;

export function ArrowUpRight(props: IconProps) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}

export function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d={open ? "M5 5l12 12M17 5 5 17" : "M3 8h16M3 14h16"} stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.4" />
      <path d="m10.5 10.5 3.5 3.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Small leaf glyph used as the garden-status marker. */
export function GrowthGlyph({ stage }: { stage: "seedling" | "growing" | "evergreen" | "queued" }) {
  const paths: Record<string, string> = {
    queued: "M8 13V9",
    seedling: "M8 14V9M8 9c0-2.5 2-3.5 4-3.5C12 8 10.5 9 8 9Z",
    growing: "M8 14V7M8 9c0-2.5 2-3.5 4-3.5C12 8 10.5 9 8 9ZM8 7c0-2.5-2-3.5-4-3.5C4 6 5.5 7 8 7Z",
    evergreen: "M8 14V4M8 2.5 12.5 9h-9L8 2.5ZM8 6l5 6H3l5-6Z",
  };
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d={paths[stage]} stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}
