import {
  CreditCard,
  Database,
  Gauge,
  MonitorSmartphone,
  Rocket,
  Server,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend",
    icon: <MonitorSmartphone size={22} />,
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: <Server size={22} />,
    items: ["Node.js", "NestJS", "Express.js", "PHP", "REST APIs", "Authentication"],
  },
  {
    title: "Databases",
    icon: <Database size={22} />,
    items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
  },
  {
    title: "Payments & Integrations",
    icon: <CreditCard size={22} />,
    items: ["CCAvenue", "PayPal", "Cashfree", "PayU", "Shopify APIs", "Webhooks"],
  },
  {
    title: "DevOps & Deployment",
    icon: <Rocket size={22} />,
    items: ["GitHub Actions", "CI/CD", "Hostinger VPS", "Coolify", "Linux"],
  },
  {
    title: "Tools & Optimization",
    icon: <Gauge size={22} />,
    items: ["Git", "Bitbucket", "Postman", "Technical SEO", "Web Performance"],
  },
];

const Skills = () => (
  <section id="skills" className="bg-white py-20 px-6 md:px-20">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="uppercase tracking-[0.4em] text-gray-500 text-sm">
          Toolkit
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
          Skills & Technologies
        </h2>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          What I use to take a product from the first screen to production.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(({ title, icon, items }) => (
          <div
            key={title}
            className="group rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="shrink-0 bg-yellow-100 text-yellow-700 p-2.5 rounded-lg group-hover:bg-yellow-400 group-hover:text-black transition-colors duration-300">
                {icon}
              </span>
              <h3 className="text-lg font-bold text-gray-900">{title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
