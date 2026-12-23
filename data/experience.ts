/** Areas a reader can filter the résumé by. */
export const areas = ["Operations", "Program management", "Supply chain", "Analytics", "Research and marketing"] as const;

export type Area = (typeof areas)[number];

export type ExperienceDetail = { text: string; areas: Area[] };

export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  /** First and last month, YYYY-MM. Displayed dates are derived from these. */
  start: string;
  end: string;
  details: ExperienceDetail[];
  caseStudy?: string;
  /** A gap between jobs, shown on the timeline but not as a job. */
  isBreak?: boolean;
};

/** Newest first. Source: master CV, December 2026. */
export const experience: ExperienceItem[] = [
  {
    company: "GLS",
    role: "Operations Associate",
    location: "Berlin, Germany",
    start: "2026-09",
    end: "2026-11",
    details: [
      {
        text: "Sorted inbound and outbound parcels, ran damage and quality checks and segregated dangerous goods in line with SOPs and safety rules.",
        areas: ["Operations", "Supply chain"],
      },
      {
        text: "Spotted shipment irregularities early and escalated them through structured handovers with delivery personnel and courier collection.",
        areas: ["Operations", "Supply chain"],
      },
    ],
  },
  {
    company: "Wolt Market",
    role: "Operations Associate (Grocery Associate)",
    location: "Berlin, Germany",
    start: "2025-08",
    end: "2026-08",
    details: [
      {
        text: "Cut average peak-hour picking time by 22%, from 23 to 18 seconds per item, by redesigning and testing the picking workflow.",
        areas: ["Operations", "Supply chain", "Analytics"],
      },
      {
        text: "Handled daily inventory, restocking, replenishment cues, promotional-season readiness and shift handovers, keeping orders accurate for partners and riders in a fast-paced international team.",
        areas: ["Operations", "Supply chain"],
      },
    ],
    caseStudy: "wolt-peak-hour-picking",
  },
  {
    company: "Karls Erdbeeren",
    role: "Strawberry Stall Operator",
    location: "Berlin, Germany",
    start: "2025-03",
    end: "2025-08",
    details: [
      {
        text: "Ran a seasonal store on my own: served customers, ordered stock based on daily sales tracking and handled the daily cash closing.",
        areas: ["Operations", "Supply chain"],
      },
    ],
  },
  {
    company: "Relocation to Berlin",
    role: "Career break",
    location: "",
    start: "2024-07",
    end: "2025-03",
    details: [],
    isBreak: true,
  },
  {
    company: "Rupeek Fintech",
    role: "Junior Program Manager",
    location: "Bengaluru, India",
    start: "2022-06",
    end: "2024-06",
    details: [
      {
        text: "Raised daily branch throughput by 67%, from 15 to 25 customers per branch, across a capacity expansion of three new branches. CRM, SQL and Tableau data showed machine processing time (about 2 hours per loan) was the constraint, so I coordinated the rollout of two more automated gold-loan machines per branch, from three to five.",
        areas: ["Operations", "Program management", "Analytics"],
      },
      {
        text: "Automated recurring management reporting and maintained Advanced Excel and Power BI dashboards that gave Operations, Technology and customer-facing teams daily visibility into variances and bottlenecks.",
        areas: ["Analytics"],
      },
      {
        text: "Coordinated execution across Operations, Customer Experience and KYC teams, tracking milestones, risks, dependencies, escalations and next steps for leadership.",
        areas: ["Program management"],
      },
      {
        text: "Wrote and maintained SOPs, process-flow diagrams and tracking sheets that documented business requirements, standardised workflows and reduced repetitive manual reporting.",
        areas: ["Operations", "Program management"],
      },
      {
        text: "Designed standardised questionnaires and ran customer interviews to find friction in the branch loan journey, then turned the feedback into workflow and service improvements.",
        areas: ["Research and marketing"],
      },
      {
        text: "Supported branch expansion and machine deployment, and produced operational and customer feedback reports.",
        areas: ["Program management"],
      },
    ],
    caseStudy: "rupeek-branch-expansion",
  },
  {
    company: "Dime Klear Pvt. Ltd.",
    role: "Marketing Intern",
    location: "India",
    start: "2021-05",
    end: "2021-07",
    details: [
      {
        text: "Analysed customers, competitors and market dynamics for an early-stage water-filtration startup using SWOT, PESTLE, Porter's Five Forces and the 7Ps, and delivered a strategic positioning brief and technical product communication.",
        areas: ["Research and marketing"],
      },
    ],
    caseStudy: "dime-klear-market-research",
  },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function monthLabel(value: string) {
  const [year, month] = value.split("-").map(Number);
  return `${months[month - 1]} ${year}`;
}

export function periodLabel(item: Pick<ExperienceItem, "start" | "end">) {
  return `${monthLabel(item.start)} to ${monthLabel(item.end)}`;
}

export const education = {
  degree: "B.Tech in Chemical Engineering, Minor in Management",
  school: "National Institute of Technology Karnataka (NITK), Surathkal",
  period: "2018 to 2022",
  coursework: [
    [
      "Operations, analytics and systems",
      "Business Analytics and Decision Making, Process Dynamics and Control, Numerical Methods, Computer Programming, Computer Simulation Lab, Design and Simulation Lab, Process Calculations, Process Design of Chemical Equipment, Chemical Process Industries",
    ],
    [
      "Management, commercial and finance",
      "Principles of Management, Performance Management, Human Resource Management, Marketing Management, International Business Management, Entrepreneurship, Managerial Economics, Engineering Economics, Corporate Finance, Banking, Financial Services and Insurance",
    ],
    [
      "Energy, safety and technical",
      "Chemical Engineering Thermodynamics, Heat Transfer, Mass Transfer I and II, Petroleum Refining Processes, Pollution Control and Safety in Process Industries, Environmental Studies",
    ],
  ],
} as const;

export const training = [
  ["McKinsey Forward Program", "Completed 2026"],
  ["Salesforce Trailhead", "Get Started with Data Basics and Reporting (7 badges), and the Build Your AI Foundation with Data and Automation trail, 2026"],
  ["HubSpot Academy", "In progress"],
  ["German B1", "In preparation"],
] as const;

export const skills = [
  [
    "Data and reporting",
    "Advanced Excel (pivot tables, lookups, logical formulas, data cleansing), SQL (working level), Power BI, Tableau, KPI and variance reporting, dashboard automation, root-cause analysis, financial and scenario modelling, survey analysis",
  ],
  [
    "Program and operations",
    "Program and project coordination, cross-functional stakeholder management, risk and dependency tracking, process improvement (DMAIC), SOP development, process mapping, requirements gathering, pilot design, customer research",
  ],
  [
    "Supply chain and logistics",
    "Inventory and replenishment, reorder-point and safety-stock planning, weeks-of-cover analysis, order picking and fulfilment, parcel sorting, quality and damage checks, dangerous-goods identification and segregation, health and safety compliance",
  ],
  ["Tools", "PowerPoint, Asana, Notion, Jira (ticketing), HubSpot, Salesforce (foundational: reports and dashboards), ChatGPT API, Claude API"],
  ["Languages", "English (C1, certified), German (A2, learning toward B1), Hindi (native), Kannada (native)"],
] as const;
