export const profiles = [
  ["GitHub", "https://github.com/saadbrayhi"],
  ["LinkedIn", "https://www.linkedin.com/in/saad-brayhi-425784397"],
] as const;

export type Project = {
  name: string;
  category: string;
  description: string;
  stack: string;
  links: string[][];
};
export type Study = Project & {
  slug: string;
  alt: string;
  role: string;
  problem: string;
  flow: string[];
  decisions: [string, string][];
  outcome: string;
};

export const studies: Study[] = [
  {
    name: "EarthPulse",
    slug: "earthpulse",
    category: "NASA Space Apps Challenge 2026",
    description:
      "Comparing NASA radar observations to show where a wetland’s signal changed over 24 days.",
    alt: "EarthPulse overview with a radar observation of Tanguar Haor and the paired pixel count",
    stack: "Next.js, Leaflet, Python, Rasterio",
    role: "I led a six-person team, built the interactive map and integrated the Python analysis.",
    problem:
      "Two radar images of Tanguar Haor, Bangladesh, captured the same wetland on October 6 and 30, 2026. A side-by-side view alone makes it hard to tell whether a patch has changed or the images simply use different scales.",
    flow: [
      "NISAR rasters",
      "Python + Rasterio",
      "JSON + WebP",
      "Next.js + Leaflet",
    ],
    decisions: [
      [
        "Compare the same ground",
        "The analysis checks that the two rasters share a coordinate system and pixel grid. It excludes a pair if either value is missing or invalid, then converts the radar measurements to decibels and subtracts the first observation from the second.",
      ],
      [
        "Keep measurement separate from display",
        "The Python pipeline calculates statistics at full resolution. The map loads compressed previews and a shared report, so zooming and swiping never change the underlying numbers.",
      ],
      [
        "Give both dates one scale",
        "The explorer uses the same intensity range for both images. A draggable divider keeps the location fixed while the reader switches dates. A separate change layer highlights shifts beyond ±3 dB.",
      ],
    ],
    outcome:
      "The prototype compares 6.97 million paired pixels. The highlighted areas show changes in radar backscatter. Confirming flood extent would require independent validation.",
    links: [
      ["https://earthpulse-nasa.vercel.app/", "Live demo"],
      ["https://github.com/saadbrayhi/Earth-Pulse", "Source code"],
    ],
  },
  {
    name: "Pathly",
    slug: "pathly",
    category: "Study abroad",
    description:
      "Helping students compare study destinations, plan applications and ask for personal guidance.",
    alt: "Pathly homepage with an application roadmap and study search",
    stack: "Next.js, Prisma, PostgreSQL, Vercel",
    role: "I led three teammates, structured the backend, migrated the content and built support requests.",
    problem:
      "Students need to connect country requirements, scholarship options and visa steps to their own plans. Static pages could present the information, but left students without a direct way to ask for help with a specific application.",
    flow: [
      "Next.js route",
      "Support service",
      "Prisma repository",
      "PostgreSQL",
    ],
    decisions: [
      [
        "Move content into PostgreSQL",
        "I migrated static content using Prisma. A country record can now serve both the study guide and the support form, so a request can reference the same destination a student was exploring.",
      ],
      [
        "Draw clear boundaries",
        "I split the backend into routes, services and repositories. The route validates the form. The service resolves a preferred country when the student has one. Only the repository needs to know how Prisma reads and writes the records.",
      ],
      [
        "Save the request first",
        "The service stores the request before trying to send a notification. If email delivery fails, the record still exists and the student can receive a request ID without submitting again.",
      ],
    ],
    outcome:
      "I deployed Pathly to Vercel with a custom domain. Students can explore options and submit a request even if they haven’t chosen a destination yet.",
    links: [
      ["https://pathly-mocha.vercel.app/", "Live demo"],
      ["https://github.com/saadbrayhi/Pathly", "Source code"],
    ],
  },
];

export const projects: Project[] = [
  {
    name: "SkillTrade",
    category: "Skill exchange",

    description:
      "At TechTalks Academy, I worked with a team to build a skill exchange platform. I contributed to authentication and connected the application to PostgreSQL using Prisma and Supabase.",
    stack: "Next.js, PostgreSQL, Prisma, Supabase",
    links: [["https://github.com/saadbrayhi/SkillTrade", "Source code"]],
  },
  {
    name: "User Management",
    category: "Web and mobile",
    description:
      "I built web and mobile clients that share a NestJS API for searching and paging through user records. I deployed the clients and API on Vercel and Render, configured cross-origin access and hosted PostgreSQL on Neon.",
    stack: "Angular, Ionic, NestJS, PostgreSQL",
    links: [
      ["https://user-crud-assignment-zeta.vercel.app/", "Live demo"],
      ["https://github.com/saadbrayhi/UserM-Web", "Web code"],
      ["https://github.com/saadbrayhi/user-management-mobile", "Mobile code"],
    ],
  },
];

export const jobs = [
  [
    "Oct 2026 — Present",
    "Software Engineer",
    "VNEXT Technologies, Dubai",
    "I develop C#/.NET plug-ins and custom APIs for lead qualification, opportunity stages and pricing in a Dataverse sales CRM. I protect sales records with role checks, transactions and optimistic concurrency. I also build JavaScript commands and contribute to React and TypeScript components for Power Apps.",
  ],
  [
    "Dec 2025 — Dec 2026",
    "Full-Stack Developer",
    "Freelance, Netherlands",
    "I built vehicle registration and editing for a car rental platform, including automatic vehicle lookup from Dutch license plates through RDW. I implemented authentication across Angular and Ionic clients, secured mobile tokens and developed interfaces in nine languages.",
  ],
  [
    "Nov 2024 — Nov 2025",
    "Full-Stack Developer",
    "TechNova, Remote, Lebanon",
    "I built a real-time reservation system that checks availability to prevent double bookings. I added an owner dashboard, cancellations and automated customer notifications. I also delivered web apps for hospitality clients and contributed to a retail point-of-sale system.",
  ],
];
