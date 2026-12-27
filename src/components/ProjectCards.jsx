import {
  ArrowRight,
  ExternalLink,
  Github,
  MapPin,
  PackageCheck,
  ShoppingBag,
  Webhook,
} from "lucide-react";
import { motion } from "framer-motion";
import { conferenceTech } from "./projectsData";

const reveal = (index = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay: index * 0.1 },
});

const cardClass =
  "group h-full bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm hover:shadow-2xl transition-shadow duration-500";

const Tags = ({ items }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li
        key={item}
        className="bg-yellow-100 text-yellow-800 px-2 py-1 text-xs rounded"
      >
        {item}
      </li>
    ))}
  </ul>
);

const Screenshot = ({ title, image, imageAlt, ratio }) => (
  <div className={`overflow-hidden bg-gray-100 ${ratio}`}>
    <img
      src={image}
      alt={imageAlt ?? `${title} website home page`}
      loading="lazy"
      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
    />
  </div>
);

const LiveButton = ({ title, link }) => (
  <a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Open the live ${title} website`}
    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-black text-white hover:bg-gray-800 transition"
  >
    <ExternalLink size={16} />
    Live Website
  </a>
);

export const GroupHeading = ({ title, subtitle }) => (
  <div className="mt-24 mb-10 text-center">
    <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{title}</h3>
    <p className="mt-3 text-gray-500 max-w-2xl mx-auto">{subtitle}</p>
  </div>
);

const FeaturedText = ({ project, large }) => (
  <>
    <p className="text-sm font-semibold text-yellow-700">
      {project.contribution}
    </p>
    <h4
      className={`mt-2 font-bold text-gray-900 ${large ? "text-2xl md:text-3xl" : "text-2xl"}`}
    >
      {project.title}
    </h4>
    <p className="mt-3 mb-5 text-gray-600 leading-relaxed">
      {project.description}
    </p>
    <Tags items={project.tech} />
    <div className="mt-auto pt-6">
      <LiveButton {...project} />
    </div>
  </>
);

// Full-width card; `flip` puts the screenshot on the right.
export const FeaturedWide = ({ project, flip }) => (
  <motion.div {...reveal()}>
    <article className={`${cardClass} grid lg:grid-cols-5`}>
      <div className={`lg:col-span-3 ${flip ? "lg:order-last" : ""}`}>
        <Screenshot {...project} ratio="aspect-video lg:aspect-auto lg:h-full" />
      </div>
      <div className="lg:col-span-2 p-6 md:p-8 flex flex-col items-start lg:min-h-96">
        <FeaturedText project={project} large />
      </div>
    </article>
  </motion.div>
);

export const FeaturedCard = ({ project, index }) => (
  <motion.div {...reveal(index)}>
    <article className={`${cardClass} flex flex-col`}>
      <Screenshot {...project} ratio="aspect-video" />
      <div className="p-6 md:p-8 flex flex-col items-start flex-1">
        <FeaturedText project={project} />
      </div>
    </article>
  </motion.div>
);

export const ConferenceCard = ({ project, index }) => {
  const { title, place, description, accent, link } = project;

  return (
    <motion.div
      {...reveal(index % 3)}
      // Desktop: two wide cards, then three narrower ones.
      // Tablet: two columns, with the last card filling its row.
      className={`last:md:col-span-2 ${index < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
    >
      <article className={`${cardClass} flex flex-col`}>
        <div className="relative">
          <Screenshot {...project} ratio="aspect-[2.43]" />
          <span
            className="absolute bottom-0 left-0 inline-flex items-center gap-1.5 rounded-tr-lg px-3 py-1.5 text-xs font-medium text-white"
            style={{ backgroundColor: accent }}
          >
            <MapPin size={13} />
            {place}
          </span>
        </div>
        <div
          className="p-6 flex flex-col items-start flex-1 border-t-4"
          style={{ borderColor: accent }}
        >
          <h4 className="text-xl font-bold" style={{ color: accent }}>
            {title}
          </h4>
          <p className="mt-2 mb-4 text-sm text-gray-600">{description}</p>
          <Tags items={conferenceTech} />
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open the live ${title} website`}
            className="mt-auto pt-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-900 underline decoration-2 underline-offset-4"
            style={{ textDecorationColor: accent }}
          >
            Live Website <ExternalLink size={14} />
          </a>
        </div>
      </article>
    </motion.div>
  );
};

const flowSteps = [
  { label: "Shopify", icon: <ShoppingBag size={24} /> },
  { label: "Webhook", icon: <Webhook size={24} /> },
  { label: "Order", icon: <PackageCheck size={24} /> },
];

// Backend work has no page to screenshot, so show the workflow instead.
const ShopifyFlow = () => (
  <div
    role="img"
    aria-label="Workflow: a Shopify event triggers a webhook, which creates an order"
    className="aspect-video bg-[#f6f3f2] flex items-center justify-center gap-3 px-4"
  >
    {flowSteps.map(({ label, icon }, index) => (
      <div key={label} className="flex items-center gap-3">
        {index > 0 && <ArrowRight size={18} className="text-yellow-500 mb-6" />}
        <div className="text-center">
          <span className="mx-auto grid place-items-center w-14 h-14 rounded-xl bg-white border border-gray-200 shadow-sm text-gray-900">
            {icon}
          </span>
          <span className="block mt-2 text-xs font-medium text-gray-600">
            {label}
          </span>
        </div>
      </div>
    ))}
  </div>
);

// Beads per rod: how many sit at the top, out of five
const abacusRods = [2, 4, 1, 3, 0, 5, 2];

// No public screenshots exist for this app, so draw its subject instead.
const AbacusIllustration = () => (
  <div
    role="img"
    aria-label="Illustration of an abacus"
    className="aspect-video bg-[#f6f3f2] grid place-items-center"
  >
    <svg viewBox="0 0 220 124" className="w-3/5" aria-hidden="true">
      {abacusRods.map((top, rod) => {
        const x = 26 + rod * 28;
        return (
          <g key={rod}>
            <line x1={x} x2={x} y1="8" y2="116" stroke="#9ca3af" strokeWidth="2" />
            {Array.from({ length: 5 }, (_, bead) => (
              <rect
                key={bead}
                x={x - 11}
                y={bead < top ? 11 + bead * 14 : 43 + bead * 14}
                width="22"
                height="12"
                rx="6"
                fill={rod % 2 ? "#111827" : "#facc15"}
              />
            ))}
          </g>
        );
      })}
      <rect x="4" y="4" width="212" height="116" rx="8" fill="none" stroke="#111827" strokeWidth="6" />
    </svg>
  </div>
);

const visuals = {
  shopify: <ShopifyFlow />,
  abacus: <AbacusIllustration />,
};

const textLinkClass =
  "inline-flex items-center gap-2 text-sm font-semibold text-gray-900 underline decoration-yellow-400 decoration-2 underline-offset-4";

export const PlatformCard = ({ project, index, className }) => (
  <motion.div {...reveal(index % 3)} className={className}>
    <article className={`${cardClass} flex flex-col`}>
      {project.image ? (
        <Screenshot {...project} ratio="aspect-video" />
      ) : (
        visuals[project.visual]
      )}
      <div className="p-6 flex flex-col items-start flex-1">
        <h4 className="text-xl font-bold text-gray-900">{project.title}</h4>
        <p className="mt-1 text-sm font-semibold text-yellow-700">
          {project.contribution}
        </p>
        {project.company && (
          <p className="text-sm text-gray-500">{project.company}</p>
        )}
        <p className="mt-3 mb-4 text-sm text-gray-600">{project.description}</p>
        <Tags items={project.tech} />
        {(project.link || project.github) && (
          <div className="mt-auto pt-5 flex flex-wrap gap-x-6 gap-y-2">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open the live ${project.title} website`}
                className={textLinkClass}
              >
                Live Website <ExternalLink size={14} />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub`}
                className={textLinkClass}
              >
                <Github size={14} /> Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  </motion.div>
);
