const github = "https://github.com/suipebrandon";

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  tools: string[];
  /** Live site or code. Leave out when there is nothing public to open yet. */
  link?: { href: string; label: string };
  caseStudy?: string;
  /** Extra copy for the stacked cards on the home page. */
  featured?: { headline: string; text: string; note: string };
};

const live = (href: string) => ({ href, label: "Visit live site" });
const code = (repo: string) => ({ href: `${github}/${repo}`, label: "View code on GitHub" });

export const projects: Project[] = [
  {
    slug: "codoff",
    name: "CODOFF",
    kind: "Prototype",
    summary:
      "The interface for an AI app builder meant to work online or offline. The demo uses simulated replies.",
    tools: ["React", "TypeScript", "Ollama"],
    link: live("https://codoff.vercel.app/"),
    featured: {
      headline: "An AI app builder designed to keep working offline",
      text: "The interface for planning, previewing and testing an app, plus a routing layer that picks a local or cloud model for each request.",
      note: "The public demo uses simulated AI replies",
    },
  },
  {
    slug: "qmc",
    name: "QMC Shop",
    kind: "Product page",
    summary:
      "An interactive sneaker page with colour and size selection and a view from every angle.",
    tools: ["Next.js", "React", "Tailwind CSS"],
    link: live("https://qmc-shop.vercel.app/"),
    featured: {
      headline: "A sneaker page you can explore",
      text: "A product page for QMC in Buea. Shoppers switch between colours, pick a size and see the shoe from different angles, and the main picture updates straight away.",
      note: "Front-end demo: the cart is not connected yet",
    },
  },
  {
    slug: "firmant",
    name: "FirmAnt",
    kind: "Client website",
    summary:
      "An English and French site for a construction company, with content the team edits in Sanity.",
    tools: ["Next.js", "TypeScript", "Sanity"],
    link: live("https://www.firmantcameroon.com/en/"),
    featured: {
      headline: "One construction company, two languages",
      text: "A business site for FirmAnt Cameroon with English and French routes for home, about, services, portfolio and contact, and content the team can edit in Sanity.",
      note: "Live at firmantcameroon.com",
    },
  },
  {
    slug: "heart",
    name: "Heart Disease Prediction",
    kind: "Machine learning",
    summary:
      "A web app that estimates heart disease risk from 13 clinical readings, built as my final-year project.",
    tools: ["Python", "scikit-learn", "Flask"],
    link: code("Heart-Disease-Project"),
    caseStudy: "/projects/heart-disease-prediction",
  },
  {
    slug: "fuchor",
    name: "Fuchor City",
    kind: "Client website",
    summary:
      "A guest house site in Buea with amenities, a photo gallery, WhatsApp contact and dark mode.",
    tools: ["React", "Tailwind CSS", "Express"],
    link: live("https://fuchor-city-v2.vercel.app/"),
  },
  {
    slug: "danny",
    name: "Danny’s Zara Cake Clinic",
    kind: "Client website",
    summary: "A cake studio site in Limbe with a four-step order form that sends through WhatsApp.",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: live("https://v0-danny-zarra-cake-clinic.vercel.app/"),
  },
  {
    slug: "camfounders",
    name: "CamFounders",
    kind: "In progress",
    summary:
      "A digital magazine where Cameroonian tech founders share lessons from building startups, with story submissions, reviews and admin approval.",
    tools: ["Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    slug: "stack-forge-website",
    name: "Stack Forge website",
    kind: "Company website",
    summary:
      "The site for the technology company I founded, covering its three divisions, health innovation work and projects.",
    tools: ["React", "Vite", "Tailwind CSS"],
    link: live("https://stack-forge-three.vercel.app/"),
  },
  {
    slug: "stack-forge-os",
    name: "Stack Forge OS",
    kind: "Early development",
    summary:
      "A Linux desktop system planned to install Linux, Windows, Android and web apps from one store. The automated build works, and a full boot test comes next.",
    tools: ["Fedora", "Python", "Containers"],
    link: code("stack-forge-os"),
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
