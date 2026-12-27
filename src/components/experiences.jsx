import { ArrowRight, ExternalLink, MapPin } from "lucide-react";

const currentRole = {
  title: "Full Stack Developer",
  company: "GRS Global",
  duration: "Aug 2026 – Present",
  location: "Ahmedabad, Gujarat",
  description: [
    "Rebuilt the GRS Global and GR Conferences platforms from scratch.",
    "Built GR Chronicle, plus the SmartCom 2027 website and admin panel.",
    "Developed conference workflows for registration and paper submission.",
    "Integrated CCAvenue and PayPal into payment flows.",
    "Automated builds and deployments with GitHub Actions, fixing out-of-memory build failures on the server.",
    "Manage production on Hostinger VPS, Coolify and Linux, along with technical SEO.",
  ],
  sites: [
    { name: "GRS Global", href: "https://grsglobal.org" },
    { name: "GR Conferences", href: "https://gr-conferences.com" },
  ],
  conferences: ["ICTCS", "ICTIS USA", "TIBS", "BIOCOM", "ICT4SD", "SmartCom 2027"],
  skills: ["React", "Next.js", "PHP", "SQL", "GitHub Actions", "Coolify"],
};

const pastRoles = [
  {
    title: "Software Development Associate - Full Stack",
    company: "Synegrow",
    duration: "Mar 2026 – Jun 2026",
    location: "Remote, Delhi",
    description: [
      "Built backend services and REST APIs with NestJS and TypeORM.",
      "Implemented authentication with OTP verification.",
      "Integrated Cashfree and PayU payment gateways.",
      "Automated Shopify order workflows with webhooks and APIs.",
    ],
    skills: ["NestJS", "Node.js", "TypeORM", "SQL", "Shopify"],
  },
  {
    title: "Full Stack Developer",
    company: "Farmseasy Tech Solutions",
    duration: "May 2025 – Feb 2026",
    location: "Chhatrapati Sambhajinagar",
    description: [
      "Developed responsive React.js interfaces for SaaS applications.",
      "Built and integrated Node.js and Express APIs.",
      "Managed application data in MongoDB and MySQL.",
      "Supported Linux server setup, releases and CI/CD deployments.",
    ],
    skills: ["React", "Node.js", "Express", "MongoDB", "MySQL"],
  },
  {
    title: "Junior Software Development Engineer",
    company: "Digital Cafeteria Solutions",
    duration: "Nov 2023 – Jan 2025",
    description: [
      "Worked on TheFooods B2B platform.",
      "Developed dashboards for companies and vendors.",
      "Created responsive UI using React.js.",
      "Collaborated with senior developers in Agile teams.",
    ],
    skills: ["React", "JavaScript", "REST APIs", "MySQL"],
  },
];

const Points = ({ items, className = "space-y-1" }) => (
  <ul className={`text-sm text-gray-600 ${className}`}>
    {items.map((point) => (
      <li key={point} className="flex gap-3">
        <span className="text-yellow-500 font-bold">▹</span>
        <span>{point}</span>
      </li>
    ))}
  </ul>
);

const Skills = ({ items }) => (
  <div className="flex flex-wrap gap-2 mt-6">
    {items.map((skill) => (
      <span
        key={skill}
        className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium transition-all duration-300 hover:bg-black hover:text-white"
      >
        {skill}
      </span>
    ))}
  </div>
);

const Location = ({ children }) => (
  <p className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
    <MapPin size={14} className="shrink-0" />
    {children}
  </p>
);

const ExperienceSection = () => (
  <section className="bg-[#f6f3f2] py-16 px-4" id="experience">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="uppercase tracking-[0.4em] text-gray-500 text-sm">
          Journey
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
          Professional Experience
        </h2>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          Building products across SaaS, E-Commerce, Academic Publishing, and
          International Conferences.
        </p>
      </div>

      {/* Current role */}
      <article className="bg-white border-2 border-yellow-400 rounded-lg p-6 md:p-8 mb-8 shadow-sm hover:shadow-md transition">
        <div className="grid gap-8 md:grid-cols-[1fr_1.7fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Current role
            </span>
            <h3 className="text-2xl font-bold text-gray-900">
              {currentRole.company}
            </h3>
            <p className="font-semibold text-gray-800 mt-1">
              {currentRole.title}
            </p>
            <p className="text-sm text-yellow-600 font-medium italic mt-2 mb-2">
              {currentRole.duration}
            </p>
            <Location>{currentRole.location}</Location>

            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {currentRole.sites.map(({ name, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 underline decoration-yellow-400 decoration-2 underline-offset-4 hover:text-yellow-600 transition"
                >
                  {name}
                  <ExternalLink size={14} />
                </a>
              ))}
            </div>

            <a
              href="/grs-global/"
              className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-black text-white hover:bg-gray-800 transition"
            >
              View all my work here
              <ArrowRight size={16} />
            </a>
          </div>

          <div>
            <Points
              items={currentRole.description}
              className="grid gap-x-8 gap-y-3 lg:grid-cols-2"
            />
            <Skills items={currentRole.skills} />
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-gray-200 flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-gray-800 mr-2">
            Conference websites built
          </span>
          {currentRole.conferences.map((name) => (
            <span
              key={name}
              className="bg-yellow-100 text-yellow-800 px-2.5 py-1 text-xs font-medium rounded"
            >
              {name}
            </span>
          ))}
        </div>
      </article>

      {/* Previous roles */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {pastRoles.map(
          ({ title, company, duration, location, description, skills }) => (
            <article
              key={company}
              className="border border-gray-200 rounded-lg p-6 h-full flex flex-col transition hover:shadow-md bg-white"
            >
              <h3 className="text-xl font-bold text-gray-900">{company}</h3>
              <p className="font-semibold text-gray-800 mt-1">{title}</p>
              <p className="text-sm text-yellow-600 font-medium italic mt-2 mb-2">
                {duration}
              </p>
              {location && <Location>{location}</Location>}
              <Points items={description} className="space-y-1.5 mt-1" />
              <div className="mt-auto">
                <Skills items={skills} />
              </div>
            </article>
          ),
        )}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
