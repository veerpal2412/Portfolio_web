import SectionHeading from "../components/SectionHeading";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaArrowRight,
  FaStar,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
} from "react-icons/fa";
import { SiExpress, SiMongodb } from "react-icons/si";

// Branded tech icons
const techIcons = {
  "React.js": { icon: FaReact, color: "text-cyan-400" },
  "Node.js": { icon: FaNodeJs, color: "text-green-500" },
  Express: { icon: SiExpress, color: "text-slate-500 dark:text-slate-300" },
  MongoDB: { icon: SiMongodb, color: "text-emerald-500" },
  HTML: { icon: FaHtml5, color: "text-orange-500" },
  CSS: { icon: FaCss3Alt, color: "text-blue-500" },
  JavaScript: { icon: FaJs, color: "text-yellow-500" },
};

// Projects Data
const projects = [
  {
    number: "01",
    name: "AQUAHACK – Hackathon Management System",
    description:
      "AQUAHACK is a centralized platform designed to organize and manage hackathon events, team registrations, project submissions, judging, and results. It streamlines the entire hackathon process, enabling participants to collaborate, showcase innovative ideas, and compete effectively.",
    image: "/projects/HMS.png",
    technologies: ["React.js", "Node.js", "Express", "MongoDB"],
    live: "https://aquahack.vercel.app/",
    github: "https://github.com/veerpal2412/AQUAHACK",
  },
  {
    number: "02",
    name: "Chat Application – Real-Time Messaging Platform",
    description:
      "A real-time chat application designed to enable seamless communication between users. It includes one-to-one messaging, user profiles, profile viewing, image and caption sharing, and a public profile gallery where users can explore other profiles and their posts.",
    image: "/projects/ChatApp.png",
    technologies: ["React.js", "Node.js", "Express", "MongoDB"],
    live: "https://chat-application-nine-rho.vercel.app/login",
    github: "https://github.com/veerpal2412/chat-application",
  },
  {
    number: "04",
    name: "Code Editor",
    description:
      "A web-based coding platform where users can write, edit, and practice HTML, CSS, and JavaScript with live previews and instant results.",
    image: "/projects/code.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    live: "https://code-editor-gray.vercel.app/",
    github: "https://github.com/veerpal2412/Code-Editor-",
  },
  {
    number: "05",
    name: "Drag and Drop Game",
    description:
      "An interactive drag-and-drop game where users arrange and match objects through simple mouse interactions.",
    image: "/projects/Drag Drop.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    live: "https://drag-drop-game-one.vercel.app/",
    github: "https://github.com/veerpal2412/DRAG-DROP-GAME",
  },
  {
    number: "06",
    name: "V-Mart",
    description:
      "V-Mart is an online shopping website where users can explore, browse, and purchase a wide range of fashion products, clothing, and accessories at affordable prices.",
    image: "/projects/Vmart.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    live: "https://vmart-static.vercel.app/",
    github: "https://github.com/veerpal2412/Vmart-Static",
  },
];

/* ═══════════════════════════════════════════════════════
   BROWSER MOCKUP
   ═══════════════════════════════════════════════════════ */
const BrowserImage = ({ image, name, featured = false }) => {
  const urlSlug = name.toLowerCase().split("–")[0].trim().replaceAll(" ", "");

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-[#1d293e] dark:bg-[#111a2d]">
      {/* Browser Header */}
      <div className="flex h-[34px] items-center gap-2 border-b border-slate-200/60 bg-slate-100 px-3 dark:border-[#1d293e] dark:bg-[#111a2d]">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e04b4b]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#d89017]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#12a77b]" />
        </div>

        <div className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-slate-200/70 px-2 py-0.5 dark:bg-[#0a1120]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
          <span className="truncate text-[10px] font-medium text-slate-500 dark:text-[#8492aa]">
            {urlSlug}.vercel.app
          </span>
        </div>

        <span className="hidden shrink-0 text-[9px] font-medium text-slate-400 dark:text-[#64748b] sm:block">
          ↗
        </span>
      </div>

      {/* Project Image */}
      <div
        className={`overflow-hidden ${
          featured
            ? "h-[200px] sm:h-[260px] lg:h-[340px]"
            : "h-[200px] sm:h-[230px] lg:h-[260px]"
        }`}
      >
        <img
          src={image}
          alt={`${name} project preview`}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   TECH TAG
   ═══════════════════════════════════════════════════════ */
const TechTag = ({ tech, featured = false }) => {
  const meta = techIcons[tech];
  const Icon = meta?.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 font-semibold text-slate-700 transition-colors hover:border-blue-400/50 dark:border-[#263550] dark:bg-[#111a2d] dark:text-[#d9e0ec] dark:hover:border-blue-500/40 ${
        featured ? "px-2.5 py-1.5 text-[11px]" : "px-2 py-1 text-[10px]"
      }`}
    >
      {Icon && <Icon className={`text-[11px] ${meta.color}`} />}
      {tech}
    </span>
  );
};

/* ═══════════════════════════════════════════════════════
   PROJECT LINKS — View Live + Source Code on EVERY card
   ═══════════════════════════════════════════════════════ */

// Featured-style buttons (used everywhere now)
const ActionButtons = ({ live, github, featured = false }) => {
  const size = featured
    ? "h-[42px] px-5 text-[12px]"
    : "h-[38px] px-3 text-[11px]";

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {live && (
        <a
          href={live}
          target="_blank"
          rel="noreferrer"
          className={`group/live inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 font-bold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/40 ${size}`}
        >
          View Live
          <FaExternalLinkAlt className="text-[9px] transition-transform duration-300 group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5" />
        </a>
      )}

      <a
        href={github}
        target="_blank"
        rel="noreferrer"
        className={`group/gh inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white font-bold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-800 hover:bg-slate-800 hover:text-white dark:border-[#263550] dark:bg-transparent dark:text-[#d9e0ec] dark:hover:border-white dark:hover:bg-white dark:hover:text-slate-900 ${size}`}
      >
        <FaGithub className="text-[11px]" />
        Code
      </a>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   PROJECT CARD (non-featured)
   ═══════════════════════════════════════════════════════ */
const ProjectCard = ({ project }) => {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-[17px] transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-xl hover:shadow-blue-500/10 dark:border-[#1d293e] dark:bg-[#0d1525] dark:hover:border-blue-500/40 sm:p-[21px]">
      {/* Ghost number in the corner */}
      <span className="pointer-events-none absolute right-3 top-3 z-10 text-[42px] font-black leading-none text-slate-200/60 dark:text-[#1d293e]">
        {project.number}
      </span>

      <BrowserImage image={project.image} name={project.name} />

      <div className="flex flex-1 flex-col pt-[18px]">
        <h3 className="pr-12 text-[18px] font-bold leading-snug tracking-[-0.3px] text-slate-900 transition-colors group-hover:text-blue-500 dark:text-white dark:group-hover:text-blue-400">
          {project.name}
        </h3>

        <p className="mt-2 line-clamp-3 text-[13px] leading-[1.65] text-slate-500 dark:text-[#a6b1c7]">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <TechTag key={tech} tech={tech} />
          ))}
        </div>

        {/* Action buttons */}
        <div className="mt-auto pt-5">
          <ActionButtons live={project.live} github={project.github} />
        </div>
      </div>
    </article>
  );
};

/* ═══════════════════════════════════════════════════════
   FEATURED PROJECT
   ═══════════════════════════════════════════════════════ */
const FeaturedProject = ({ project }) => {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 transition-colors dark:border-[#1d293e] dark:from-[#0d1525] dark:to-[#080d19] sm:p-8">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full bg-blue-500/10 blur-[100px] dark:bg-blue-500/15" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-[300px] w-[300px] rounded-full bg-purple-500/10 blur-[100px] dark:bg-purple-500/15" />

      <div className="relative grid grid-cols-1 items-center gap-7 min-[851px]:grid-cols-[0.85fr_1.15fr] min-[851px]:gap-10">
        {/* Featured Project Details */}
        <div className="flex flex-col items-start">
          {/* Badge */}
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[1.5px] text-amber-600 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-400">
            <FaStar className="text-[9px]" />
            Featured Project
          </div>

          {/* Ghost number behind title */}
          <div className="relative">
            <span className="pointer-events-none absolute -left-2 -top-8 select-none text-[100px] font-black leading-none text-slate-200/50 dark:text-[#1d293e]/60">
              {project.number}
            </span>

            <h3 className="relative text-[26px] font-extrabold leading-tight tracking-[-0.8px] text-slate-900 dark:text-white sm:text-[32px]">
              {project.name}
            </h3>
          </div>

          <p className="mt-3 max-w-[480px] text-[14px] leading-[1.75] text-slate-500 dark:text-[#a6b1c7] sm:text-[15px]">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <TechTag key={tech} tech={tech} featured />
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-6 w-full">
            <ActionButtons
              live={project.live}
              github={project.github}
              featured
            />
          </div>
        </div>

        {/* Featured Project Image */}
        <div className="group relative">
          {/* Glow behind image */}
          <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-blue-500/20 via-indigo-500/15 to-purple-500/20 opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

          <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/40 transition-all duration-300 dark:border-[#1d293e] dark:bg-[#0d1525] dark:shadow-black/40">
            <BrowserImage
              image={project.image}
              name={project.name}
              featured
            />
          </div>
        </div>
      </div>
    </article>
  );
};

/* ═══════════════════════════════════════════════════════
   MAIN SECTION
   ═══════════════════════════════════════════════════════ */
const Projects = () => {
  const featuredProject = projects[0];
  const otherProjects = projects.slice(1);

  return (
    <section
      id="projects"
      className="relative scroll-mt-[70px] overflow-hidden bg-white py-[65px] text-slate-900 transition-colors duration-300 dark:bg-[#080d19] dark:text-white min-[851px]:py-[85px]"
    >
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-[200px] top-[20%] h-[420px] w-[420px] rounded-full bg-blue-500/[0.06] opacity-0 blur-[130px] dark:opacity-100" />
        <div className="absolute -right-[200px] bottom-[20%] h-[420px] w-[420px] rounded-full bg-purple-500/[0.06] opacity-0 blur-[130px] dark:opacity-100" />
      </div>

      <div className="relative mx-auto w-full max-w-[1088px] px-[18px] min-[851px]:px-7 min-[1150px]:px-0">
        <SectionHeading
          title="Projects"
          subtitle="Check out some of my recent work"
        />

        {/* Project count badge */}
        <div className="-mt-4 mb-6 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[1.5px] text-slate-500 dark:border-[#1d293e] dark:bg-[#0a1120] dark:text-[#8492aa]">
            {String(projects.length).padStart(2, "0")} Projects
          </span>
        </div>

        {/* Featured Project */}
        <FeaturedProject project={featuredProject} />

        {/* Remaining Projects Grid */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 sm:gap-6">
          {otherProjects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>

        {/* View More CTA */}
        <div className="mt-12 flex flex-col items-center text-center">
          <p className="text-[12px] text-slate-500 dark:text-[#8492aa]">
            Want to see more? Explore my repositories on GitHub.
          </p>

          <a
            href="https://github.com/veerpal2412"
            target="_blank"
            rel="noreferrer"
            className="group mt-4 inline-flex h-[46px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-6 text-[13px] font-bold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500 hover:text-blue-600 hover:shadow-lg hover:shadow-blue-500/10 dark:border-[#26344d] dark:bg-[#111a2d] dark:text-[#d9e0ec] dark:hover:border-blue-500 dark:hover:text-blue-400"
          >
            <FaGithub className="text-[14px]" />
            View All on GitHub
            <FaArrowRight className="text-[10px] transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;