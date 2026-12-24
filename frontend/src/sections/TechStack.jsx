import SectionHeading from "../components/SectionHeading";
import { useState } from "react";
import {
  // Programming
  FaJs,
  FaJava,
  FaPython,
  FaCode,
  // Frontend
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaWind,
  FaBootstrap,
  FaMobileAlt,
  // Backend
  FaNodeJs,
  FaKey,
  FaPlug,
  // Database
  FaDatabase,
  // Testing
  FaCheckCircle,
  FaSync,
  FaClipboardList,
  FaBug,
  FaClipboardCheck,
  // Cloud
  FaServer,
  FaCloud,
  FaShieldAlt,
  // Tools
  FaGitAlt,
  FaGithub,
  FaPaperPlane,
  // Deployment
  FaRocket,
  FaGlobe,
  // AI Tools & Capabilities
  FaCrosshairs,
  FaCamera,
  FaFileAlt,
  FaImage,
  FaVolumeUp,
  FaCube,
  // Soft Skills
  FaHeart,
  FaLightbulb,
  FaUsers,
  FaComments,
  FaBookReader,
  FaClock,
  FaSearch,
  FaBrain,
} from "react-icons/fa";

/* ═══════════════════════════════════════════════════════
   50 TECHNICAL SKILLS — grouped into 11 categories
   ═══════════════════════════════════════════════════════ */
const technologies = [
  // ─── 1. Programming (4) ───
  { name: "JavaScript", category: "Programming", icon: <FaJs />, color: "#F7DF1E" },
  { name: "C", category: "Programming", icon: <FaCode />, color: "#A8B9CC" },
  { name: "Java", category: "Programming", icon: <FaJava />, color: "#F89820" },
  { name: "Python", category: "Programming", icon: <FaPython />, color: "#3776AB" },

  // ─── 2. Frontend (6) ───
  { name: "HTML5", category: "Frontend", icon: <FaHtml5 />, color: "#E34F26" },
  { name: "CSS3", category: "Frontend", icon: <FaCss3Alt />, color: "#1572B6" },
  { name: "React.js", category: "Frontend", icon: <FaReact />, color: "#61DAFB" },
  { name: "Tailwind CSS", category: "Frontend", icon: <FaWind />, color: "#06B6D4" },
  { name: "Bootstrap", category: "Frontend", icon: <FaBootstrap />, color: "#7952B3" },
  { name: "Responsive Web Design", category: "Frontend", icon: <FaMobileAlt />, color: "#06B6D4" },

  // ─── 3. Backend & APIs (5) ───
  { name: "Node.js", category: "Backend", icon: <FaNodeJs />, color: "#339933" },
  { name: "Express.js", category: "Backend", icon: <FaCode />, color: "#64748B" },
  { name: "REST APIs", category: "Backend", icon: <FaCode />, color: "#3B82F6" },
  { name: "JWT Auth", category: "Backend", icon: <FaKey />, color: "#D946EF" },
  { name: "API Integration", category: "Backend", icon: <FaPlug />, color: "#6366F1" },

  // ─── 4. Database (3) ───
  { name: "MongoDB", category: "Database", icon: <FaDatabase />, color: "#47A248" },
  { name: "MySQL", category: "Database", icon: <FaDatabase />, color: "#00758F" },
  { name: "SQL", category: "Database", icon: <FaDatabase />, color: "#10B981" },

  // ─── 5. Software Testing (8) ───
  { name: "Manual Testing", category: "Testing", icon: <FaCheckCircle />, color: "#F59E0B" },
  { name: "Functional Testing", category: "Testing", icon: <FaCheckCircle />, color: "#F59E0B" },
  { name: "Regression Testing", category: "Testing", icon: <FaSync />, color: "#F59E0B" },
  { name: "Test Case Design", category: "Testing", icon: <FaClipboardList />, color: "#F59E0B" },
  { name: "Bug Identification", category: "Testing", icon: <FaBug />, color: "#EF4444" },
  { name: "API Testing", category: "Testing", icon: <FaCode />, color: "#3B82F6" },
  { name: "SDLC", category: "Testing", icon: <FaClipboardCheck />, color: "#8B5CF6" },
  { name: "STLC", category: "Testing", icon: <FaClipboardCheck />, color: "#8B5CF6" },

  // ─── 6. Cloud Computing (4) ───
  { name: "AWS EC2", category: "Cloud", icon: <FaServer />, color: "#FF9900" },
  { name: "AWS Lambda", category: "Cloud", icon: <FaCode />, color: "#FF9900" },
  { name: "AWS S3", category: "Cloud", icon: <FaCloud />, color: "#FF9900" },
  { name: "AWS IAM", category: "Cloud", icon: <FaShieldAlt />, color: "#FF9900" },

  // ─── 7. Development Tools (4) ───
  { name: "Git", category: "Tools", icon: <FaGitAlt />, color: "#F05032" },
  { name: "GitHub", category: "Tools", icon: <FaGithub />, color: "#64748B" },
  { name: "VS Code", category: "Tools", icon: <FaCode />, color: "#007ACC" },
  { name: "Postman", category: "Tools", icon: <FaPaperPlane />, color: "#FF6C37" },

  // ─── 8. Deployment (3) ───
  { name: "Vercel", category: "Deployment", icon: <FaRocket />, color: "#94A3B8" },
  { name: "Render", category: "Deployment", icon: <FaServer />, color: "#46E3B7" },
  { name: "Netlify", category: "Deployment", icon: <FaGlobe />, color: "#00C7B7" },

  // ─── 9. AI & ML Tools (5) ───
  { name: "YOLOv8", category: "AI Tools", icon: <FaCrosshairs />, color: "#00BCD4" },
  { name: "OpenCV", category: "AI Tools", icon: <FaCamera />, color: "#5C3EE8" },
  { name: "Streamlit", category: "AI Tools", icon: <FaRocket />, color: "#FF4B4B" },
  { name: "EasyOCR", category: "AI Tools", icon: <FaFileAlt />, color: "#FF6B35" },
  { name: "BLIP", category: "AI Tools", icon: <FaImage />, color: "#9D4EDD" },

  // ─── 10. AI Capabilities (4) ───
  { name: "Object Detection", category: "AI Capabilities", icon: <FaCrosshairs />, color: "#06B6D4" },
  { name: "Image Captioning", category: "AI Capabilities", icon: <FaImage />, color: "#8B5CF6" },
  { name: "OCR", category: "AI Capabilities", icon: <FaFileAlt />, color: "#F59E0B" },
  { name: "Text-to-Speech", category: "AI Capabilities", icon: <FaVolumeUp />, color: "#EC4899" },

  // ─── 11. Core Concepts (4) ───
  { name: "OOP", category: "Core Concepts", icon: <FaCube />, color: "#6366F1" },
  { name: "Debugging", category: "Core Concepts", icon: <FaBug />, color: "#EF4444" },
  { name: "Problem Solving", category: "Core Concepts", icon: <FaLightbulb />, color: "#F59E0B" },
  { name: "Cross-browser Compatibility", category: "Core Concepts", icon: <FaGlobe />, color: "#06B6D4" },
];

/* ═══════════════════════════════════════════════════════
   SOFT SKILLS — 7 from the resume
   ═══════════════════════════════════════════════════════ */
const softSkills = [
  { name: "Communication", icon: <FaComments /> },
  { name: "Teamwork", icon: <FaUsers /> },
  { name: "Time Management", icon: <FaClock /> },
  { name: "Adaptability", icon: <FaSync /> },
  { name: "Quick Learning", icon: <FaBookReader /> },
  { name: "Attention to Detail", icon: <FaSearch /> },
  { name: "Analytical Thinking", icon: <FaBrain /> },
];

/* ═══════════════════════════════════════════════════════
   FILTER CATEGORIES
   ═══════════════════════════════════════════════════════ */
const categories = [
  "All",
  "Programming",
  "Frontend",
  "Backend",
  "Database",
  "Testing",
  "Cloud",
  "Tools",
  "Deployment",
  "AI Tools",
  "AI Capabilities",
  "Core Concepts",
];

const TechStack = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredTechnologies =
    activeCategory === "All"
      ? technologies
      : technologies.filter((tech) => tech.category === activeCategory);

  return (
    <section
      id="techstack"
      className="min-h-screen bg-slate-50 px-[18px] py-[65px] text-slate-900 transition-colors duration-300 dark:bg-[#0d1423] dark:text-white min-[851px]:px-7 min-[851px]:py-[85px] min-[1150px]:px-0"
    >
      <div className="mx-auto w-full max-w-[1088px]">
        {/* Heading */}
        <SectionHeading
          title="My"
          highlight="Tech Stack"
          subtitle="Technologies I work with — from frontend interfaces to full-stack applications."
        />

        {/* ─── Category Filters ─── */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-1.5 min-[851px]:justify-start">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === "All"
                ? technologies.length
                : technologies.filter((t) => t.category === category).length;

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all duration-300 ${
                  isActive
                    ? "border-transparent bg-gradient-to-r from-[#3b82f6] to-[#6366f1] text-white shadow-md shadow-blue-500/25"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blue-500/40 hover:text-blue-500 dark:border-[#1e2a40] dark:bg-[#0d1524] dark:text-[#b8c9e6] dark:hover:border-blue-500/40 dark:hover:text-white"
                }`}
              >
                {category}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold leading-none ${
                    isActive
                      ? "bg-white/25 text-white"
                      : "bg-slate-100 text-slate-500 dark:bg-[#1e2a40] dark:text-[#94a3b8]"
                  }`}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* ─── Result indicator ─── */}
        <div className="mb-5 flex items-center justify-center min-[851px]:justify-start">
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[1.5px] text-slate-500 dark:border-[#1e2a40] dark:bg-[#0d1524] dark:text-[#8492aa]">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            Showing {filteredTechnologies.length} of {technologies.length} skills
          </p>
        </div>

        {/* ─── Technology Cards ─── */}
        <div
          key={activeCategory}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7"
        >
          {filteredTechnologies.map((tech) => (
            <div
              key={tech.name}
              className="group relative flex h-[110px] cursor-pointer flex-col items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#3b82f6] hover:shadow-[0_8px_25px_rgba(59,130,246,0.10)] dark:border-[#1c293d] dark:bg-[#0d1524] dark:hover:border-[#3b82f6] dark:hover:bg-[#141f33]"
            >
              {/* Top accent bar */}
              <div
                className="absolute inset-x-0 top-0 h-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ backgroundColor: tech.color }}
              />

              <div
                className="text-[30px] transition-transform duration-300 group-hover:scale-110"
                style={{ color: tech.color }}
              >
                {tech.icon}
              </div>

              <p className="px-2 text-center text-[11px] font-semibold leading-tight text-slate-800 dark:text-white">
                {tech.name}
              </p>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredTechnologies.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center dark:border-[#1e2a40]">
            <p className="text-[13px] text-slate-500 dark:text-[#8492aa]">
              No skills in this category yet.
            </p>
          </div>
        )}

        {/* ═══════════ SOFT SKILLS ═══════════ */}
        <div className="mt-14">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/10 text-rose-500 dark:bg-rose-400/10 dark:text-rose-400">
              <FaHeart className="text-[13px]" />
            </div>
            <h3 className="text-[12px] font-bold uppercase tracking-[2px] text-slate-800 dark:text-white">
              Soft Skills
            </h3>
            <span className="rounded-full bg-rose-500/10 px-2 py-0.5 text-[10px] font-bold leading-none text-rose-600 dark:bg-rose-400/10 dark:text-rose-400">
              {String(softSkills.length).padStart(2, "0")}
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-rose-500/30 to-transparent" />
          </div>

          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <span
                key={skill.name}
                className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-white px-3.5 py-2 text-[12px] font-medium text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-500/40 hover:bg-rose-500/5 hover:shadow-sm dark:border-rose-400/20 dark:bg-[#0d1524] dark:text-[#cbd5e1] dark:hover:border-rose-400/40 dark:hover:bg-rose-400/5"
              >
                <span className="text-[11px] text-rose-500 dark:text-rose-400">
                  {skill.icon}
                </span>
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;