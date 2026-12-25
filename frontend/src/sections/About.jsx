import SectionHeading from "../components/SectionHeading";
import {
  FaMapMarkerAlt,
  FaLaptopCode,
  FaGraduationCap,
  FaArrowRight,
  FaBriefcase,
  // FaTrophy,
  FaUsers,
  FaCode,
  FaRocket,
  FaCheckCircle,
  FaTerminal,
  FaLayerGroup,
} from "react-icons/fa";

const highlights = [
  {
    icon: FaGraduationCap,
    iconColor: "text-blue-500 dark:text-blue-400",
    iconBg: "bg-blue-500/10 dark:bg-blue-400/10",
    label: "Education",
    value: "B.Tech CSE · 2026",
  },
  {
    icon: FaMapMarkerAlt,
    iconColor: "text-purple-500 dark:text-purple-400",
    iconBg: "bg-purple-500/10 dark:bg-purple-400/10",
    label: "Location",
    value: "Noida, UP",
  },
  {
    icon: FaLaptopCode,
    iconColor: "text-emerald-500 dark:text-emerald-400",
    iconBg: "bg-emerald-500/10 dark:bg-emerald-400/10",
    label: "Focus",
    value: "Fullstack + Software Dev",
  },
  {
    icon: FaBriefcase,
    iconColor: "text-orange-500 dark:text-orange-400",
    iconBg: "bg-orange-500/10 dark:bg-orange-400/10",
    label: "Status",
    value: "Actively Hiring",
  },
];

const roleChips = [
  {
    label: "Fullstack Developer",
    icon: FaCode,
    color: "text-blue-500 dark:text-blue-400",
  },
  {
    label: "Software Developer",
    icon: FaTerminal,
    color: "text-purple-500 dark:text-purple-400",
  },
  {
    label: "MERN Stack",
    icon: FaLayerGroup,
    color: "text-emerald-500 dark:text-emerald-400",
  },
  {
    label: "Open to Opportunities",
    icon: FaCheckCircle,
    color: "text-orange-500 dark:text-orange-400",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden bg-white text-slate-900 transition-colors dark:bg-[#080d19] dark:text-white"
    >
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-500/[0.08] opacity-0 blur-[140px] dark:opacity-100" />
        <div className="absolute -bottom-[200px] left-[5%] h-[360px] w-[360px] rounded-full bg-purple-500/[0.06] opacity-0 blur-[120px] dark:opacity-100" />
        <div className="absolute -bottom-[200px] right-[5%] h-[360px] w-[360px] rounded-full bg-indigo-500/[0.06] opacity-0 blur-[120px] dark:opacity-100" />
      </div>

      <div className="relative mx-auto w-full max-w-[1088px] px-[18px] py-[65px] min-[851px]:px-7 min-[851px]:py-[85px] min-[1150px]:px-0">
        <SectionHeading
          title="About"
          highlight="Me"
          subtitle="Get to know more about me"
        />

        {/* ═══════════ SPLIT LAYOUT ═══════════ */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* ─── LEFT: Circular portrait ─── */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[340px] lg:sticky lg:top-24">
              {/* Ambient glow behind */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/30 via-indigo-500/25 to-purple-500/30 blur-3xl" />

              {/* Rotating dashed outer ring */}
              <div className="absolute -inset-4 animate-[spin_45s_linear_infinite] rounded-full border border-dashed border-blue-400/30 dark:border-blue-400/25" />

              {/* Orbiting dots */}
              <div className="absolute -inset-4 animate-[spin_20s_linear_infinite]">
                <div className="absolute left-1/2 top-0 -ml-1 h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.9)]" />
              </div>
              <div className="absolute -inset-4 animate-[spin_28s_linear_infinite_reverse]">
                <div className="absolute right-0 top-1/2 -mt-1 h-2 w-2 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.9)]" />
              </div>

              {/* Gradient ring + circular photo */}
              <div className="relative aspect-square rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 p-[4px] shadow-[0_25px_70px_-20px_rgba(59,130,246,0.55)]">
                <div className="h-full w-full overflow-hidden rounded-full border-[5px] border-white bg-white dark:border-[#080d19] dark:bg-[#080d19]">
                  <img
                    src="/veerpal.jpg"
                    alt="Veerpal"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Availability badge */}
              <div className="absolute -bottom-2 left-1/2 z-10 -translate-x-1/2">
                <div className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg shadow-emerald-500/40 ring-2 ring-white dark:ring-[#080d19]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                  Open to Work
                </div>
              </div>
            </div>
          </div>

          {/* ─── RIGHT: Content ─── */}
          <div className="lg:col-span-7">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-blue-500 to-transparent" />
              <span className="text-[11px] font-bold uppercase tracking-[2.5px] text-blue-600 dark:text-blue-400">
                Who I am
              </span>
            </div>

            {/* Headline */}
            <h3 className="mt-4 text-[34px] font-extrabold leading-[1.1] tracking-[-1.5px] min-[521px]:text-[42px]">
              <span className="bg-gradient-to-r from-[#4a91ff] via-[#6f7fff] to-[#a384ff] bg-clip-text text-transparent">
                Fresh ideas.
              </span>
              <br />
              <span className="text-slate-900 dark:text-white">
                Real code. Ready to ship.
              </span>
            </h3>

            {/* Role chips — with icons */}
            <div className="mt-5 flex flex-wrap gap-2">
              {roleChips.map(({ label, icon: Icon, color }) => (
                <span
                  key={label}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-white dark:border-[#1d293e] dark:bg-[#0d1423] dark:text-[#a6b1c7] dark:hover:border-blue-400/40 dark:hover:bg-[#111a2d]"
                >
                  <Icon
                    className={`text-[11px] ${color} transition-transform duration-300 group-hover:scale-110`}
                  />
                  {label}
                </span>
              ))}
            </div>

            {/* Bio — personal, interesting, fresh-grad tone */}
            <div className="mt-6 space-y-4 text-[14px] leading-[1.85] text-slate-600 dark:text-[#a6b1c7] min-[521px]:text-[15px]">
              <p>
                Hi, I&apos;m{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  Veerpal
                </span>{" "}
                — a{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  2026 B.Tech CSE graduate
                </span>{" "}
                from AKTU who turns caffeine, curiosity, and clean architecture
                into working software. I build end-to-end web products with the{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  MERN stack
                </span>{" "}
                — from pixel-perfect React interfaces to reliable Node.js
                backends.
              </p>
              <p>
                College wasn&apos;t just lectures for me — I showed up for{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  every hackathon, tech fest, workshop, and event
                </span>{" "}
                I could get into. That&apos;s where I learned to work with
                people, ship under pressure, and pick up new tools overnight.
                The habit stuck — I still learn something new every week and
                don&apos;t shy away from problems I haven&apos;t solved before.
              </p>
              <p>
                Right now I&apos;m{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  actively looking for a fullstack or software developer role
                </span>{" "}
                where I can grow fast, contribute from day one, and build
                things that actually get used. If you&apos;ve got a team that
                values curiosity and clean code — let&apos;s talk.
              </p>
            </div>

            {/* Highlights grid */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/40 hover:shadow-md dark:border-[#1d293e] dark:bg-[#0a1120]"
                  >
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${item.iconBg} ${item.iconColor}`}
                    >
                      <Icon className="text-[13px]" />
                    </div>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[1.2px] text-slate-500 dark:text-[#94a3b8]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-[12px] font-semibold leading-tight text-slate-800 dark:text-[#d9e0ec]">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="group inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 px-5 text-[13px] font-bold text-white shadow-md shadow-blue-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/45"
              >
                Let&apos;s work together
                <FaArrowRight className="text-[10px] transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <a
                href="/veerpal.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-[13px] font-bold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/60 hover:text-blue-600 dark:border-[#1d293e] dark:bg-[#0d1423] dark:text-[#d3daea] dark:hover:border-blue-400/40 dark:hover:text-blue-400"
              >
                View Resume
              </a>
            </div>
          </div>
        </div>

        {/* ═══════════ CURRENTLY STATUS STRIP ═══════════ */}
        <div className="mt-16 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-5 dark:border-[#1d293e] dark:from-[#0d1423] dark:to-[#0a1120]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px]">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2">
                <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-bold text-slate-800 dark:text-[#e2e8f0]">
                Currently:
              </span>
            </div>

            {[
              { icon: FaBriefcase, text: "Actively job hunting" },
              { icon: FaGraduationCap, text: "B.Tech CSE · 2026" },
              { icon: FaRocket, text: "Building side projects" },
              { icon: FaUsers, text: "Open to collabs" },
            ].map((tag) => {
              const Icon = tag.icon;
              return (
                <span
                  key={tag.text}
                  className="inline-flex items-center gap-1.5 text-slate-600 dark:text-[#a6b1c7]"
                >
                  <Icon className="text-[11px] text-blue-500 dark:text-blue-400" />
                  {tag.text}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;