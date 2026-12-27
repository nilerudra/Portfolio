import grsGlobal from "../assets/work/grs-global.webp";
import grConferences from "../assets/work/gr-conferences.webp";
import grChronicle from "../assets/work/gr-chronicle.webp";
import smartcom from "../assets/work/smartcom.webp";
import ictcs from "../assets/work/ictcs.webp";
import ictisUsa from "../assets/work/ictis-usa.webp";
import tibs from "../assets/work/tibs.webp";
import biocom from "../assets/work/biocom.webp";
import ict4sd from "../assets/work/ict4sd.webp";
import grJournals from "../assets/work/gr-journals.webp";
import thefooods from "../assets/work/thefooods.webp";
import farmseasy from "../assets/work/farmseasy.webp";
import lymlyn from "../assets/work/lymlyn.webp";
import learningPod from "../assets/work/learning-pod.webp";
import hope from "../assets/work/hope.webp";
import lenden from "../assets/work/lenden.webp";
import edunexus from "../assets/work/edunexus.webp";

// Shown on the GRS Global page (/grs-global/)
export const featuredProjects = [
  {
    title: "GRS Global",
    contribution: "Redeveloped from scratch",
    description:
      "Redeveloped the corporate website with modern responsive interfaces, improved website structure, SEO, and production deployment.",
    tech: ["React.js", "Next.js", "JavaScript", "Tailwind CSS", "PHP", "SEO"],
    image: grsGlobal,
    link: "https://grsglobal.org/",
  },
  {
    title: "GR Conferences",
    contribution: "Redeveloped from scratch",
    description:
      "Redesigned and redeveloped the international conference platform with modern UI, responsive layouts, and improved website functionality.",
    tech: ["React.js", "Next.js", "JavaScript", "Tailwind CSS"],
    image: grConferences,
    link: "https://gr-conferences.com/",
  },
  {
    title: "GR Chronicle",
    contribution: "Developed from scratch",
    description:
      "Built a content-driven platform with modern interfaces, responsive layouts, and website functionality.",
    tech: ["React.js", "Next.js", "JavaScript", "Tailwind CSS"],
    image: grChronicle,
    link: "https://grsglobal.org/chronicle/",
  },
  {
    title: "SmartCom 2027",
    contribution: "Public website and admin panel from scratch",
    description:
      "Developed the conference website and administration system, including conference-related functionality, registration workflows, and backend integrations.",
    tech: ["React.js", "PHP", "SQL", "REST APIs"],
    image: smartcom,
    link: "https://www.smartcomconference.com/",
  },
];

export const conferenceTech = [
  "React.js",
  "Next.js",
  "JavaScript",
  "Tailwind CSS",
];

// `accent` is taken from each conference's own branding.
export const conferenceProjects = [
  {
    title: "ICTCS",
    place: "Nairobi, Kenya",
    description:
      "Website for the conference on ICT for Competitive Strategies.",
    accent: "#b45309",
    image: ictcs,
    link: "https://ictcsconf.com/",
  },
  {
    title: "ICTIS USA",
    place: "New York, USA",
    description: "Website for the conference on ICT for Intelligent Systems.",
    accent: "#5b3fa8",
    image: ictisUsa,
    link: "https://ictisusa.com/",
  },
  {
    title: "TIBS",
    place: "Manila, Philippines",
    description:
      "Website for the conference on Technological Intelligence and Business Strategies.",
    accent: "#15803d",
    image: tibs,
    link: "https://tibsconf.com/",
  },
  {
    title: "BIOCOM",
    place: "New York, USA",
    description:
      "Website for the conference on Innovations in Biotechnology and Health Sciences.",
    accent: "#1e3a6e",
    image: biocom,
    link: "https://biocomconf.com/",
  },
  {
    title: "ICT4SD",
    place: "Goa, India",
    description:
      "Website for the conference on ICT for Sustainable Development.",
    accent: "#86486f",
    image: ict4sd,
    link: "https://ict4sd.org/",
  },
];

export const journalsProject = {
  title: "GR Journals",
  contribution: "Platform maintenance and upgrades",
  description:
    "Maintaining and improving an academic publishing platform, working on website functionality, performance, and production infrastructure.",
  tech: ["Maintenance", "Performance", "Production"],
  image: grJournals,
  link: "https://gr-journals.com/",
};

// Shown on the home page, below the GRS Global card
export const otherProjects = [
  {
    title: "Farmseasy",
    company: "Farmseasy Tech Solutions",
    contribution: "Full stack development",
    description:
      "A smart farm management platform that helps farmers manage crops, track farm activities, and access agricultural resources.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    image: farmseasy,
    link: "https://farmseasy-fawn.vercel.app/",
  },
  {
    title: "Shopify Integrations",
    visual: "shopify",
    company: "Synegrow",
    contribution: "Backend development",
    description:
      "Developed Shopify integrations, browser scripting, webhook workflows, automated order creation, and order management functionality.",
    tech: ["NestJS", "Node.js", "Shopify APIs", "Webhooks"],
  },
  {
    title: "TheFooods",
    company: "Digital Cafeteria Solutions",
    contribution: "Full stack development",
    description:
      "Worked on a B2B mobile and web application connecting companies and vendors, including dashboards and responsive interfaces.",
    tech: ["React.js", "JavaScript", "REST APIs", "MySQL"],
    image: thefooods,
    link: "https://thefooods.com/",
  },
];

export const personalProjects = [
  {
    title: "Learning Pod",
    contribution: "Learning platform",
    description:
      "Builds a roadmap around what you want to learn, with lessons, quizzes, and pods of people to learn with. Shortlisted in the top 8 at Hackothsava 2024.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    image: learningPod,
    link: "https://learning-pod.netlify.app/",
    github: "https://github.com/nilerudra/Learning-Pod",
  },
  {
    title: "Hope",
    contribution: "Social impact platform",
    description:
      "Connects volunteers with NGOs for donations and social work, with real-time chat, post sharing, and role-based dashboards.",
    tech: ["React.js", "Node.js", "MongoDB", "Socket.IO"],
    image: hope,
    link: "https://hope-link.netlify.app/",
    github: "https://github.com/nilerudra/Hope",
  },
  {
    title: "LYMLYN",
    contribution: "Online fashion store",
    description:
      "A store for clothing, footwear, and bags, with category browsing, a shopping cart, and customer accounts.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    image: lymlyn,
    link: "https://lymlyn.netlify.app/",
  },
  {
    title: "Lenden",
    contribution: "Property listing website",
    description:
      "Browse flats, row houses, shops, and bungalows by type, with user accounts and an admin panel for adding properties.",
    tech: ["JavaScript", "Node.js", "Express.js", "MongoDB"],
    image: lenden,
    github: "https://github.com/nilerudra/Len-Den",
  },
  {
    title: "Edunexus",
    contribution: "Android app",
    description:
      "For students and teachers: progress tracking, attendance, lecture schedules, and task submissions.",
    tech: ["Java", "XML", "Firebase"],
    image: edunexus,
    imageAlt: "Edunexus logo with an illustration of a student using a laptop",
    github: "https://github.com/nilerudra/Edunexus",
  },
  {
    title: "The Best Abacus",
    contribution: "Windows application",
    description:
      "An interactive desktop application for children to practice and learn abacus skills.",
    tech: ["C#", "MySQL", "Windows Forms"],
    visual: "abacus",
  },
];
