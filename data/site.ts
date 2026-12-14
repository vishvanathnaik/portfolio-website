export type SiteLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const site = {
  name: "Vishvanath Naik",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://vishvanathnaik.com").replace(/\/$/, ""),
  positioning: "Exploring sustainability, technology and the systems that shape our world.",
  supporting:
    "Engineer by education. Operator by experience. Curious about how technology, economics and human behaviour shape a more sustainable future.",
  description:
    "Vishvanath Naik — engineer, operator and independent writer in Berlin, exploring sustainability, technology, economics and conscious living. Case studies, essays, field notes and a weekly newsletter.",
  location: "Berlin, Germany",
  email: "naik.vishvanath.17@gmail.com",
  locale: "en_GB",
};

export const primaryNav: SiteLink[] = [
  { label: "Work", href: "/work" },
  { label: "Writing", href: "/writing" },
  { label: "Field Notes", href: "/field-notes" },
  { label: "Systems Lab", href: "/systems-lab" },
  { label: "Reading", href: "/reading" },
  { label: "About", href: "/about" },
];

export const siteLinks: SiteLink[] = [
  { label: "Email", href: `mailto:${site.email}` },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vishvanath-naik-083140197", external: true },
  { label: "GitHub", href: "https://github.com/vishvanathnaik", external: true },
];

export const footerColumns: { title: string; links: SiteLink[] }[] = [
  {
    title: "Read",
    links: [
      { label: "Writing", href: "/writing" },
      { label: "Field Notes", href: "/field-notes" },
      { label: "Reading", href: "/reading" },
      { label: "Newsletter", href: "/newsletter" },
      { label: "RSS", href: "/rss.xml" },
    ],
  },
  {
    title: "Work",
    links: [
      { label: "Case studies", href: "/work" },
      { label: "Systems Lab", href: "/systems-lab" },
      { label: "Services", href: "/services" },
      { label: "Résumé", href: "/resume" },
    ],
  },
  {
    title: "Person",
    links: [
      { label: "About", href: "/about" },
      { label: "Now", href: "/now" },
      { label: "Contact", href: "/contact" },
      { label: "Impressum", href: "/impressum" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];

export const writingCategories = [
  "Sustainability",
  "Climate Innovation",
  "Economics",
  "Circular Economy",
  "Technology",
  "Mindfulness",
  "Philosophy",
  "Psychology",
  "Conscious Living",
  "Society and Cities",
] as const;

export type WritingCategory = (typeof writingCategories)[number];

export function categorySlug(category: string) {
  return category.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const newsletter = {
  name: "The World We Build",
  tagline: "A newsletter about the systems, money and habits that decide what kind of world we end up with.",
  /** Used while Brevo isn't configured: readers can subscribe by email. */
  mailtoHref:
    "mailto:naik.vishvanath.17@gmail.com?subject=Subscribe%20to%20The%20World%20We%20Build&body=Hi%20Vishvanath%2C%20please%20add%20me%20to%20the%20newsletter.",
  format: [
    { label: "The idea", text: "One idea, explained simply." },
    { label: "The question", text: "The question it raises." },
    { label: "Looking closer", text: "What's really going on underneath." },
    { label: "What works", text: "A real example of it done well." },
    { label: "Try this", text: "Something small you can use this week." },
  ],
};
