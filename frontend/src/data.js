// Edit this file to update everything on the site EXCEPT projects
// (projects are loaded live from your Flask /projects API).

export const profile = {
  name: "Nathan Do",
  role: "Software Engineer",
  // Short status line(s) shown under your name in the hero
  availability: ["Open to Relocation", "Available 2026"],
  // A few sentences about you. Each string is its own paragraph.
  about: [
    "I build full-stack software, from the database up to the interface.",
    "Recently I've been focused on backend fundamentals, designing data models and REST APIs with Flask and SQLAlchemy, then wiring them into React frontends.",
    "I learn by building real things and shipping them.",
  ],
  links: {
    github: "https://github.com/NathanTDo",
    email: "nathantdo04@example.com",
    // Optional: link to a resume PDF (leave empty to hide the button)
    resume: "/Nathan_Do_Resume.pdf",
  },
};

export const experience = [
  {
    title: "Senior Technical Support Assistant",
    company: "UCR Undergraduate Education",
    period: "Oct 2024 — Jun 2026",
    description:
      "Resolved 200+ technical support tickets with a 95% satisfaction rate, diagnosing and troubleshooting complex issues for 50% faster resolutions. Designed and maintained UCR web pages with JavaScript, HTML, and CSS, and documented IT procedures and equipment inventory.",
  },
];

export const education = [
  {
    degree: "Bachelor of Science, Computer Science",
    school: "University of California, Riverside",
    period: "Graduated 2026",
    description:
      "Relevant coursework: Data Structures, Algorithms, Operating Systems, Databases, Software Engineering.",
  },
];

// Grouped skills, shown as a labeled grid of pills.
export const skills = [
  {
    category: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "SQL", "Java", "C++"],
  },
  {
    category: "Frontend",
    items: ["React", "React Native", "Vite", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Flask", "SQLAlchemy", "Node.js", "REST APIs"],
  },
  {
    category: "Infrastructure",
    items: ["AWS", "Docker", "Git", "PostgreSQL", "SQLite"],
  },
];
