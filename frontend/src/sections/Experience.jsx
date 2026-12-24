import SectionHeading from "../components/SectionHeading";
import {
  FaBriefcase,
  FaGraduationCap,
  FaCalendarAlt,
  FaBuilding,
  FaUniversity,
  FaAward,
  FaReact,
  FaNodeJs,
  FaCode,
  FaAws,
} from "react-icons/fa";
import { SiMongodb } from "react-icons/si";

// Branded icon map for technology badges
const techIcons = {
  "React.js": FaReact,
  "Node.js": FaNodeJs,
  "REST APIs": FaCode,
  MongoDB: SiMongodb,
  "AWS EC2": FaAws,
  "AWS S3": FaAws,
  "AWS IAM": FaAws,
};

// Shared accent tokens — single source of truth for education vs experience colors
const ACCENT = {
  education: { hex: "#818CF8", iconClass: "text-indigo-400" },
  experience: { hex: "#3B82F6", iconClass: "text-blue-500" },
};

const timeline = [
  // ─── EDUCATION ───
  {
    type: "education",
    title: "Bachelor of Technology",
    organization: "Computer Science & Engineering",
    date: "AUGUST 2022 — JUNE 2026",
    college: "Rakhshpal Bahadur College of Engineering & Technology",
    university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    scoreLabel: "Cumulative GPA",
    scoreValue: "7.71",
    scoreSuffix: "/10.0",
    inProgress: false,
  },
  {
    type: "education",
    title: "Intermediate (Class 12) — PCM",
    organization: "Science Stream",
    date: "2021 — 2022",
    college: "N.R. Inter College, Wazirganj, Budaun",
    university: "Uttar Pradesh Board (UP Board)",
  },
  // ─── INTERNSHIPS ───
  {
    type: "experience",
    title: "MERN Stack Developer Intern",
    organization: "SparkTales",
    date: "MARCH 2025 — APRIL 2025",
    description:
      "Worked on responsive React interfaces, MERN stack development and REST API integration. Contributed to reusable UI components and backend data integration.",
    technologies: ["React.js", "Node.js", "REST APIs", "MongoDB"],
  },
  {
    type: "experience",
    title: "AWS Cloud Intern",
    organization: "SparkTales",
    date: "SEPTEMBER 2024 — OCTOBER 2024",
    description:
      "Gained practical exposure to AWS cloud services, including EC2, S3 and IAM. Worked with cloud infrastructure concepts and access management.",
    technologies: ["AWS EC2", "AWS S3", "AWS IAM"],
  },
];

/* ═══════════════════════════════════════════════════════
   SHARED PRIMITIVES — each defined once, used everywhere
   ═══════════════════════════════════════════════════════ */

// Circular icon badge on the timeline (used by header, divider, and item rows)
const TimelineBadge = ({ type, centered = false }) => {
  const Icon = type === "education" ? FaGraduationCap : FaBriefcase;
  const accent = ACCENT[type];

  return (
    <div
      className={`absolute left-0 ${
        centered ? "top-1/2 -translate-y-1/2" : "top-0"
      } z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-white shadow-sm dark:bg-[#080d19]`}
      style={{ borderColor: accent.hex }}
    >
      <Icon className={`text-[15px] ${accent.iconClass}`} />
    </div>
  );
};

// Vertical connector line
const TimelineLine = ({ colorClass, fullHeight = false }) => (
  <div
    className={`absolute left-5 ${
      fullHeight ? "inset-y-0" : "top-10 bottom-0"
    } w-0.5 -translate-x-1/2 ${colorClass}`}
  />
);

// Section pill ("EDUCATION" / "EXPERIENCE")
const SectionPill = ({ type }) => {
  const isEdu = type === "education";
  const Icon = isEdu ? FaGraduationCap : FaBriefcase;
  const classes = isEdu
    ? "border-indigo-500/30 bg-indigo-500/5 text-indigo-500 dark:border-indigo-400/30 dark:bg-indigo-400/10 dark:text-indigo-300"
    : "border-blue-500/30 bg-blue-500/5 text-blue-500 dark:border-blue-400/30 dark:bg-blue-400/10 dark:text-blue-300";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-bold tracking-[1.5px] ${classes}`}
    >
      <Icon className="text-[10px]" />
      {isEdu ? "EDUCATION" : "EXPERIENCE"}
    </span>
  );
};

// Section header row — education top header OR experience divider
// `divider` flag switches between the two variants
const SectionHeaderRow = ({ type, divider = false }) => {
  const isEdu = type === "education";

  return (
    <div className={`relative ${divider ? "py-4" : "pb-8"}`}>
      <TimelineLine
        fullHeight={divider}
        colorClass={
          divider
            ? "bg-gradient-to-b from-indigo-400/30 via-indigo-400/30 to-blue-400/30"
            : isEdu
              ? "bg-indigo-400/30"
              : "bg-blue-400/30"
        }
      />
      <TimelineBadge type={type} centered={divider} />
      <div
        className={`flex items-center gap-3 pl-14 ${
          divider ? "" : "h-10"
        }`}
      >
        <SectionPill type={type} />
        <div
          className={`h-px flex-1 bg-gradient-to-r ${
            isEdu ? "from-indigo-500/30" : "from-blue-500/30"
          } to-transparent`}
        />
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   ENTRY CARD — the content of a single timeline entry
   ═══════════════════════════════════════════════════════ */
const EntryCard = ({ item }) => {
  const Icon = item.type === "education" ? FaGraduationCap : FaBriefcase;
  const { hex } = ACCENT[item.type];

  return (
    <div className="pl-14">
      <div className="rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-500/5 dark:border-[#1d293e] dark:bg-[#0d1423] dark:hover:border-[#2a3a55]">
        {/* HEADER */}
        <div className="flex flex-col gap-3 min-[700px]:flex-row min-[700px]:items-start min-[700px]:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider"
                style={{ backgroundColor: `${hex}20`, color: hex }}
              >
                <Icon className="text-[9px]" />
                {item.type === "education" ? "EDUCATION" : "INTERNSHIP"}
              </span>

              {item.inProgress && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold tracking-wider text-emerald-600 dark:text-emerald-400">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  IN PROGRESS
                </span>
              )}
            </div>

            <h3 className="mt-2 text-[17px] font-bold leading-snug text-slate-900 dark:text-[#f1f5f9] min-[521px]:text-[18px]">
              {item.title}
            </h3>

            <p className="mt-1 text-[13px] font-semibold" style={{ color: hex }}>
              {item.organization}
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-semibold text-slate-600 dark:border-[#1d293e] dark:bg-[#0a1120] dark:text-[#a6b1c7] min-[700px]:mt-1">
            <FaCalendarAlt className="text-[9px]" />
            {item.date}
          </div>
        </div>

        {/* EXPERIENCE BODY */}
        {item.type === "experience" && (
          <>
            <p className="mt-3 text-[13px] leading-[1.65] text-slate-600 dark:text-[#a6b1c7]">
              {item.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.technologies.map((tech) => {
                const TechIcon = techIcons[tech];
                return (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-medium text-slate-700 dark:border-[#1d293e] dark:bg-[#101a2b] dark:text-[#cbd5e1]"
                  >
                    {TechIcon && (
                      <TechIcon className="text-[10px] text-slate-500 dark:text-slate-400" />
                    )}
                    {tech}
                  </span>
                );
              })}
            </div>
          </>
        )}

        {/* EDUCATION BODY */}
        {item.type === "education" && (
          <div className="mt-3 space-y-2">
            {item.college && (
              <div className="flex items-start gap-2 text-[12px]">
                <FaBuilding className="mt-0.5 shrink-0 text-[10px] text-slate-400" />
                <span className="font-semibold text-slate-800 dark:text-[#e2e8f0]">
                  {item.college}
                </span>
              </div>
            )}
            {item.university && (
              <div className="flex items-start gap-2 text-[12px]">
                <FaUniversity className="mt-0.5 shrink-0 text-[10px] text-slate-400" />
                <span className="text-slate-500 dark:text-[#a6b1c7]">
                  {item.university}
                </span>
              </div>
            )}
            {item.scoreLabel && (
              <div className="inline-flex items-center gap-2 rounded-lg border border-indigo-500/30 bg-indigo-500/5 px-3 py-1.5 dark:border-indigo-400/30 dark:bg-indigo-400/10">
                <FaAward className="text-[11px] text-indigo-500 dark:text-indigo-400" />
                <span className="text-[11px] text-slate-600 dark:text-[#a6b1c7]">
                  {item.scoreLabel}
                </span>
                <span className="text-[12px] font-bold text-indigo-600 dark:text-indigo-400">
                  {item.scoreValue}
                  {item.scoreSuffix || ""}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   ITEM ROW — badge + optional connector + entry card
   ═══════════════════════════════════════════════════════ */
const TimelineItemRow = ({ item, drawLine, lineColor }) => (
  <div className={`relative ${drawLine ? "pb-8" : ""}`}>
    {drawLine && <TimelineLine colorClass={lineColor} />}
    <TimelineBadge type={item.type} />
    <EntryCard item={item} />
  </div>
);

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════ */
const Experience = () => {
  const educationItems = timeline.filter((e) => e.type === "education");
  const experienceItems = timeline.filter((e) => e.type === "experience");

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-b border-slate-200 bg-white text-slate-900 transition-colors duration-300 dark:border-[#1d293e] dark:bg-[#080d19] dark:text-white"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-[200px] top-[15%] h-[420px] w-[420px] rounded-full bg-blue-500/[0.06] opacity-0 blur-[130px] dark:opacity-100" />
        <div className="absolute -right-[200px] bottom-[15%] h-[420px] w-[420px] rounded-full bg-indigo-500/[0.06] opacity-0 blur-[130px] dark:opacity-100" />
      </div>

      <div className="relative mx-auto w-full max-w-[1088px] px-[18px] py-[65px] min-[851px]:px-7 min-[851px]:py-[85px] min-[1150px]:px-0">
        <SectionHeading
          title="Experience &"
          highlight="Education"
          subtitle="My professional journey and academic background"
        />

        {/* ═══════════════ ONE CONTINUOUS TIMELINE ═══════════════ */}
        <div className="relative">
          {/* ─── EDUCATION HEADER ─── */}
          <SectionHeaderRow type="education" />

          {/* ─── EDUCATION ITEMS ─── */}
          {educationItems.map((item) => (
            <TimelineItemRow
              key={item.title}
              item={item}
              drawLine
              lineColor="bg-indigo-400/30"
            />
          ))}

          {/* ─── EXPERIENCE DIVIDER ─── */}
          <SectionHeaderRow type="experience" divider />

          {/* ─── EXPERIENCE ITEMS ─── */}
          {experienceItems.map((item, idx) => (
            <TimelineItemRow
              key={item.title}
              item={item}
              drawLine={idx < experienceItems.length - 1}
              lineColor="bg-blue-400/30"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;