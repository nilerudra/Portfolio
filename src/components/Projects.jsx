import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { GroupHeading, PlatformCard } from "./ProjectCards";
import {
  conferenceProjects,
  featuredProjects,
  journalsProject,
  otherProjects,
  personalProjects,
} from "./projectsData";

const grsProjects = [
  ...featuredProjects,
  ...conferenceProjects,
  journalsProject,
];

const GrsGlobalCard = () => (
  <motion.article
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <a
      href="/grs-global/"
      className="group grid lg:grid-cols-5 bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm hover:shadow-2xl transition-shadow duration-500"
    >
      <div className="lg:col-span-3 grid grid-cols-2 gap-2 bg-[#f6f3f2] p-2">
        {featuredProjects.map(({ title, image }) => (
          <div key={title} className="overflow-hidden rounded aspect-video">
            <img
              src={image}
              alt={`${title} website home page`}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        ))}
      </div>

      <div className="lg:col-span-2 p-6 md:p-8 flex flex-col items-start justify-center">
        <p className="text-sm font-semibold text-yellow-700">
          Current role, {grsProjects.length} projects
        </p>
        <h3 className="mt-2 text-2xl md:text-3xl font-bold text-gray-900">
          GRS Global
        </h3>
        <p className="mt-3 text-gray-600 leading-relaxed">
          Corporate, publishing and international conference platforms I have
          developed, redeveloped and maintained.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {grsProjects.map(({ title }) => (
            <li
              key={title}
              className="bg-yellow-100 text-yellow-800 px-2 py-1 text-xs rounded"
            >
              {title}
            </li>
          ))}
        </ul>
        <span className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-black text-white group-hover:bg-gray-800 transition">
          View all projects
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>
    </a>
  </motion.article>
);

const Projects = () => (
  <section id="projects" className="bg-white py-20 px-6 md:px-20">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-sm uppercase tracking-[0.4em] text-gray-500 mb-3">
          Portfolio
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          Featured Projects
        </h2>

        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
          Production platforms from my professional work, along with products I
          have built on my own.
        </p>
      </div>

      <GrsGlobalCard />

      <GroupHeading
        title="Work at Other Companies"
        subtitle="Integrations and business applications from my previous roles."
      />
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {otherProjects.map((project, index) => (
          <PlatformCard
            key={project.title}
            project={project}
            index={index}
            // On tablets the odd last card fills its row
            className="last:odd:md:col-span-2 last:odd:lg:col-span-1"
          />
        ))}
      </div>

      <GroupHeading
        title="Personal Projects"
        subtitle="Products and apps built outside my day-to-day work."
      />
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {personalProjects.map((project, index) => (
          <PlatformCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
