export type Piece = {
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  date: string;
  cover: string;
  number?: number;
};

export const newsletter = {
  name: "The World We Build",
  tagline: "A newsletter about the systems, money and habits that decide what kind of world we end up with.",
  subscribeHref:
    "mailto:naik.vishvanath.17@gmail.com?subject=Subscribe%20to%20The%20World%20We%20Build&body=Hi%20Vishvanath%2C%20please%20add%20me%20to%20the%20newsletter.",
  format: [
    { label: "The idea", text: "One idea, explained simply." },
    { label: "The question", text: "The question it raises." },
    { label: "Looking closer", text: "What's really going on underneath." },
    { label: "What works", text: "A real example of it done well." },
    { label: "Try this", text: "Something small you can use this week." },
  ],
};

export const issues: Piece[] = [
  {
    slug: "issue-1-there-is-no-such-place-as-away",
    number: 1,
    title: "There is no such place as away",
    excerpt:
      "Why sustainability has less to do with technology than with systems, money and habits, and what Germany's 25-cent bottle deposit can teach us about all three.",
    date: "2026-12-11",
    cover: "pfand-cycle",
  },
];

export const essays: Piece[] = [
  {
    slug: "the-world-we-build",
    title: "The World We Build",
    subtitle: "Why sustainability is ultimately a problem of systems, economics and human behaviour",
    excerpt:
      "We have much of the technology and plenty of people care. So why is change so slow? A look at bottlenecks, missing prices and the power of the default.",
    date: "2026-12-11",
    cover: "three-forces",
  },
];

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}
