export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  period: string;
  details: string[];
  caseStudy?: string;
};

export const experience: ExperienceItem[] = [
  {
    company: "Wolt Market",
    role: "Grocery Associate",
    location: "Berlin",
    period: "Aug 2025 – Aug 2026",
    details: [
      "Daily store operations in a fast-paced, customer-facing quick-commerce environment.",
      "Redesigned the peak-hour picking workflow through a series of tested process changes, cutting average pick time from 23 to 18 seconds per item (≈22% faster).",
    ],
    caseStudy: "wolt-peak-hour-picking",
  },
  {
    company: "Rupeek Fintech",
    role: "Junior Program Manager",
    location: "Bengaluru",
    period: "Jul 2022 – Jan 2024",
    details: [
      "Coordinated the cross-functional rollout of gold-testing equipment to three additional branches as part of a five-branch loan-capacity expansion.",
      "Diagnosed an equipment bottleneck; once resolved, daily throughput rose ≈50% (12 → 18 customers per branch).",
      "Ran customer interviews and structured questionnaires; tracked KPIs and prepared management reporting.",
    ],
    caseStudy: "rupeek-branch-expansion",
  },
  {
    company: "Dime Klear Pvt. Ltd.",
    role: "Marketing Intern",
    location: "Mangalore",
    period: "May 2021 – Jul 2021",
    details: [
      "Market and competitor research for an early-stage nanotube-based water-filtration startup using SWOT, PESTLE, Porter's Five Forces and the 7Ps; identified target segments and supported outreach.",
    ],
    caseStudy: "dime-klear-market-research",
  },
];
