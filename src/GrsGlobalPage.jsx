import { ArrowLeft, CreditCard, Mail, Rocket, Search, Server } from "lucide-react";
import GlowCursor from "./components/GlowCursor";
import {
  ConferenceCard,
  FeaturedCard,
  FeaturedWide,
  GroupHeading,
} from "./components/ProjectCards";
import {
  conferenceProjects,
  featuredProjects,
  journalsProject,
} from "./components/projectsData";

const stats = [
  { value: "10", label: "Websites & Platforms" },
  { value: "6", label: "Conference Websites" },
  { value: "2", label: "Rebuilt from Scratch" },
];

const engineering = [
  {
    title: "Payments",
    icon: <CreditCard size={22} />,
    text: "Integrated CCAvenue and PayPal into application payment workflows.",
  },
  {
    title: "CI/CD",
    icon: <Rocket size={22} />,
    text: "Moved builds to GitHub Actions, which fixed out-of-memory failures on the server.",
  },
  {
    title: "Hosting",
    icon: <Server size={22} />,
    text: "Manage deployments and production on Hostinger VPS, Coolify and Linux.",
  },
  {
    title: "Technical SEO",
    icon: <Search size={22} />,
    text: "Improve metadata, performance and asset handling across the platforms.",
  },
];

const GrsGlobalPage = () => {
  const [first, second, ...rest] = featuredProjects;

  return (
    <div>
      <GlowCursor />

      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-white/80 backdrop-blur-xl shadow-lg border border-gray-200 rounded-full px-6 py-3 w-[95%] max-w-6xl flex items-center justify-between">
        <a href="/" className="text-xl font-bold tracking-wide">
          Rudra<span className="text-yellow-500">.</span>
        </a>
        <a
          href="/#experience"
          className="flex items-center gap-2 bg-black text-white px-4 sm:px-5 py-2 rounded-full hover:bg-gray-800 transition"
        >
          <ArrowLeft size={16} />
          Portfolio
        </a>
      </nav>

      <main>
        <header className="bg-[#f6f3f2] text-center px-6 pt-36 pb-16 md:pt-44 md:pb-20">
          <p className="text-gray-600 font-medium">
            Full Stack Developer • Aug 2026 – Present
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            My Work at{" "}
            <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
              GRS Global
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
            Corporate, publishing and international conference platforms that I
            have developed, redeveloped, maintained and deployed.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-10">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <p className="text-3xl font-bold text-gray-900">{value}</p>
                <p className="text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        </header>

        <section className="bg-white pb-20 px-6 md:px-20">
          <div className="max-w-6xl mx-auto">
            <GroupHeading
              title="Main Platforms"
              subtitle="The company's core websites, built or rebuilt from scratch."
            />
            <div className="grid gap-8">
              <FeaturedWide project={first} />
              <FeaturedWide project={second} flip />
              <div className="grid gap-8 md:grid-cols-2">
                {rest.map((project, index) => (
                  <FeaturedCard
                    key={project.title}
                    project={project}
                    index={index}
                  />
                ))}
              </div>
            </div>

            <GroupHeading
              title="International Conference Websites"
              subtitle="A collection of conference websites developed at GRS Global."
            />
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
              {conferenceProjects.map((project, index) => (
                <ConferenceCard
                  key={project.title}
                  project={project}
                  index={index}
                />
              ))}
            </div>

            <GroupHeading
              title="Platform Maintenance"
              subtitle="An existing platform I keep running and improving."
            />
            <FeaturedWide project={journalsProject} />
          </div>
        </section>

        <section className="bg-[#f6f3f2] pb-20 px-6 md:px-20">
          <div className="max-w-6xl mx-auto pt-1">
            <GroupHeading
              title="Behind the Websites"
              subtitle="The engineering work that keeps these platforms running."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {engineering.map(({ title, icon, text }) => (
                <div
                  key={title}
                  className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm"
                >
                  <span className="inline-block bg-yellow-100 text-yellow-700 p-2.5 rounded-lg">
                    {icon}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-gray-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">{text}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 bg-black text-white border-2 border-black px-6 py-3 rounded-full font-semibold hover:bg-transparent hover:text-black transition"
              >
                <Mail size={18} />
                Contact Me
              </a>
              <a
                href="/#projects"
                className="inline-flex items-center justify-center border-2 border-black text-black px-6 py-3 rounded-full font-semibold hover:bg-black hover:text-white transition"
              >
                See Other Projects
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default GrsGlobalPage;
