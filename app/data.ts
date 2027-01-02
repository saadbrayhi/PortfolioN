export const projects = [
  {
    name: "EarthPulse",
    category: "NASA Space Apps Challenge 2026",
    image: "wetlands.webp",
    description:
      "I led a six-person team building a wetland monitoring prototype using NASA radar data. I developed the interactive map and connected it to a Python analysis of 6.97 million paired pixels.",
    stack: ["Next.js", "Leaflet", "Python", "Rasterio"],
    links: [
      ["https://earthpulse-nasa.vercel.app/", "Live demo"],
      ["https://github.com/saadbrayhi/Earth-Pulse", "Source code"],
    ],
  },
  {
    name: "Pathly",
    category: "Study abroad",
    image: "france.jpg",
    description:
      "I led three teammates in building a platform where students can explore study options and request guidance. I organized the backend into routes, services and repositories, moved static content into PostgreSQL and deployed the site on Vercel.",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Vercel"],
    links: [["https://pathly-mocha.vercel.app/", "Live demo"]],
  },
  {
    name: "SkillTrade",
    category: "Skill exchange",
    image: "skilltrade-preview.jpg",
    description:
      "At TechTalks Academy, I worked with a team to build a skill exchange platform. I contributed to authentication and connected the application to PostgreSQL using Prisma and Supabase.",
    stack: ["Next.js", "PostgreSQL", "Prisma", "Supabase"],
    links: [["https://github.com/saadbrayhi/SkillTrade", "Source code"]],
  },
  {
    name: "User Management",
    category: "Web and mobile",
    description:
      "I built web and mobile clients that share a NestJS API for searching and paging through user records. I deployed the clients and API on Vercel and Render, configured cross-origin access and hosted PostgreSQL on Neon.",
    stack: ["Angular", "Ionic", "NestJS", "PostgreSQL"],
    links: [
      ["https://user-crud-assignment-zeta.vercel.app/", "Live demo"],
      ["https://github.com/saadbrayhi/UserM-Web", "Web code"],
      ["https://github.com/saadbrayhi/user-management-mobile", "Mobile code"],
    ],
  },
];

// Dates are stored as YYYY-MM so the labels, the machine-readable <time> values
// and the years of experience all come from one place. Leave `end` out for a
// current role.
export type Job = {
  start: string;
  end?: string;
  title: string;
  company: string;
  highlights: string[];
  stack: string[];
};

export const jobs: Job[] = [
  {
    start: "2026-10",
    title: "Software Engineer",
    company: "VNEXT Technologies, Dubai (Remote)",
    highlights: [
      "I develop C#/.NET plug-ins and custom APIs for lead qualification, opportunity stages and pricing in a Dataverse sales CRM.",
      "I protect sales records with role checks, transactions and optimistic concurrency.",
      "I also build JavaScript commands and contribute to React and TypeScript components for Power Apps.",
    ],
    stack: ["C#", ".NET", "Dataverse", "Power Apps", "React", "TypeScript"],
  },
  {
    start: "2025-12",
    end: "2026-12",
    title: "Full-Stack Developer",
    company: "Freelance, Netherlands",
    highlights: [
      "I built vehicle registration and editing for a car rental platform, including automatic vehicle lookup from Dutch license plates through RDW.",
      "I implemented authentication across Angular and Ionic clients, secured mobile tokens and developed interfaces in nine languages.",
    ],
    stack: [
      "Angular",
      "Ionic",
      "NestJS",
      "TypeScript",
      "TypeORM",
      "PostgreSQL",
      "Docker",
    ],
  },
  {
    start: "2024-11",
    end: "2025-11",
    title: "Full-Stack Developer",
    company: "TechNova, Lebanon (Remote)",
    highlights: [
      "I built a real-time reservation system that checks availability to prevent double bookings.",
      "I added an owner dashboard, cancellations and automated customer notifications.",
      "I also delivered web apps for hospitality clients and contributed to a retail point-of-sale system.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL"],
  },
];

export const skills = [
  ["Frontend", "TypeScript, React, Next.js, Angular, Ionic"],
  ["Backend", "Node.js, NestJS, C#/.NET, Python, REST APIs"],
  ["Data", "PostgreSQL, Prisma, TypeORM, Supabase, Dataverse"],
  ["Platforms", "Docker, Vercel, Render, Power Platform"],
];

export const education = [
  ["2026", "UX to Deployment Bootcamp", "NumericSlick and MasarUX"],
  ["2024", "Artificial intelligence training", "DOT Lebanon"],
  [
    "2024",
    "B.Sc. in Computer Science",
    "Faculty of Science, Lebanese University",
  ],
];

export const profile = {
  name: "Saad Al Brayhi",
  role: "Software Engineer",
  email: "saad.o.brayhi@gmail.com",
  url: "https://saadbrayhi.me",
  github: "https://github.com/saadbrayhi",
  linkedin: "https://www.linkedin.com/in/saad-brayhi-425784397",
};
