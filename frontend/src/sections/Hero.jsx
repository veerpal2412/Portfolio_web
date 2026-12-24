import {
  FaArrowRight,
  FaFileAlt,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaReact,
  FaNodeJs,
  FaCode,
  FaTerminal,
} from "react-icons/fa";
import { SiMongodb, SiTailwindcss } from "react-icons/si";

/* ─── Reusable syntax token colors ─── */
const Kw = ({ children }) => (
  <span className="text-purple-400">{children}</span>
);
const Fn = ({ children }) => (
  <span className="text-blue-400">{children}</span>
);
const Key = ({ children }) => (
  <span className="text-sky-400">{children}</span>
);
const Str = ({ children }) => (
  <span className="text-emerald-400">{children}</span>
);
const Bool = ({ children }) => (
  <span className="text-orange-400">{children}</span>
);
const Punc = ({ children }) => (
  <span className="text-slate-500">{children}</span>
);
const LineNum = ({ n }) => (
  <span className="mr-4 inline-block w-3 select-none text-right text-[11px] text-slate-600">
    {n}
  </span>
);

/* ─── Code snippet lines ─── */
const codeLines = [
  <>
    <Kw>const</Kw> <Fn>veerpal</Fn> <Punc>=</Punc> <Punc>{"{"}</Punc>
  </>,
  <>
    <span className="inline-block w-4" />
    <Key>name</Key>
    <Punc>:</Punc> <Str>&quot;Veerpal&quot;</Str>
    <Punc>,</Punc>
  </>,
  <>
    <span className="inline-block w-4" />
    <Key>role</Key>
    <Punc>:</Punc> <Str>&quot;Fullstack Developer&quot;</Str>
    <Punc>,</Punc>
  </>,
  <>
    <span className="inline-block w-4" />
    <Key>stack</Key>
    <Punc>:</Punc> <Punc>[</Punc>
    <Str>&quot;React&quot;</Str>
    <Punc>,</Punc> <Str>&quot;Node&quot;</Str>
    <Punc>,</Punc> <Str>&quot;Mongo&quot;</Str>
    <Punc>]</Punc>
    <Punc>,</Punc>
  </>,
  <>
    <span className="inline-block w-4" />
    <Key>focus</Key>
    <Punc>:</Punc> <Str>&quot;MERN Stack&quot;</Str>
    <Punc>,</Punc>
  </>,
  <>
    <span className="inline-block w-4" />
    <Key>location</Key>
    <Punc>:</Punc> <Str>&quot;Noida, UP&quot;</Str>
    <Punc>,</Punc>
  </>,
  <>
    <span className="inline-block w-4" />
    <Key>available</Key>
    <Punc>:</Punc> <Bool>true</Bool>
    <Punc>,</Punc>
  </>,
  <Punc>{"};"}</Punc>,
];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-65px)] items-center overflow-hidden bg-white text-slate-900 transition-colors dark:bg-[#080d19] dark:text-white"
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-[180px] top-[10%] h-[460px] w-[460px] rounded-full bg-blue-500/[0.07] opacity-0 blur-[130px] dark:opacity-100" />
        <div className="absolute -right-[180px] bottom-[10%] h-[460px] w-[460px] rounded-full bg-purple-500/[0.07] opacity-0 blur-[130px] dark:opacity-100" />
      </div>

      <div className="mx-auto grid w-full max-w-[1088px] grid-cols-1 items-center gap-12 px-[18px] py-[60px] min-[851px]:grid-cols-[1.05fr_0.95fr] min-[851px]:gap-10 min-[851px]:px-7 min-[851px]:py-8 min-[1150px]:px-0">
        {/* ═══════════ LEFT — TEXT ═══════════ */}
        <div className="order-2 text-center min-[851px]:order-1 min-[851px]:text-left">
          {/* Greeting pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[2px] text-slate-600 dark:border-[#1d293e] dark:bg-[#111a2d] dark:text-[#a6b1c7]">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            Hello, I&apos;m
          </div>

          {/* Name */}
          <h1 className="mt-5 text-[52px] font-extrabold leading-[1.02] tracking-[-2px] min-[521px]:text-[clamp(58px,6.4vw,76px)] min-[521px]:tracking-[-2.8px]">
            <span className="bg-gradient-to-r from-[#4a91ff] via-[#6f7fff] to-[#a384ff] bg-clip-text text-transparent">
              Veerpal
            </span>
            <span className="ml-1 inline-block h-3 w-3 rounded-full bg-blue-500 align-top" />
          </h1>

          {/* Role */}
          <h2 className="mt-4 text-[18px] font-bold leading-[1.4] text-slate-800 dark:text-[#e2e8f0] min-[521px]:text-[22px]">
            FULLSTACK DEVELOPER
            <span className="mx-2 font-normal text-slate-300 dark:text-[#475569]">
              /
            </span>
            <span className="font-semibold text-slate-500 dark:text-[#a6b1c7]">
              MERN Stack
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-[500px] text-[14px] leading-[1.75] text-slate-500 dark:text-[#a6b1c7] min-[521px]:text-[15px] min-[851px]:mx-0">
            I design and build modern, responsive web applications with
            React.js and the MERN stack. Passionate about clean UI, thoughtful
            interactions, and turning ideas into real products.
          </p>

          {/* Availability */}
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-3 py-1.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for full-time roles &amp; contracts
          </div>

          {/* Buttons */}
          <div className="mt-7 flex flex-col justify-center gap-3 min-[521px]:flex-row min-[851px]:justify-start">
            <a
              href="#projects"
              className="group inline-flex h-[48px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 px-6 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/40"
            >
              Explore Work
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="/veerpal.pdf"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 text-sm font-bold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500 hover:text-blue-600 dark:border-[#1d293e] dark:bg-transparent dark:text-[#d9e0ec] dark:hover:border-blue-500 dark:hover:text-blue-400"
            >
              <FaFileAlt className="transition-transform duration-300 group-hover:scale-110" />
              View Resume
            </a>
          </div>

          {/* Socials */}
          <div className="mt-8 flex items-center justify-center gap-3 min-[851px]:justify-start">
            <div className="flex gap-2">
              <a
                href="https://github.com/veerpal2412"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-800 hover:bg-slate-800 hover:text-white dark:border-[#1d293e] dark:bg-[#111a2d] dark:text-[#a6b1c7] dark:hover:border-white dark:hover:bg-white dark:hover:text-slate-900"
              >
                <FaGithub className="text-[14px]" />
              </a>

              <a
                href="https://www.linkedin.com/in/veerpal-b80584321/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:border-[#1d293e] dark:bg-[#111a2d] dark:text-[#a6b1c7] dark:hover:border-blue-500 dark:hover:bg-blue-500 dark:hover:text-white"
              >
                <FaLinkedin className="text-[14px]" />
              </a>

              <a
                href="mailto:veerpal7267@gmail.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500 hover:bg-blue-500 hover:text-white dark:border-[#1d293e] dark:bg-[#111a2d] dark:text-[#a6b1c7] dark:hover:border-blue-400 dark:hover:bg-blue-500 dark:hover:text-white"
              >
                <FaEnvelope className="text-[13px]" />
              </a>
            </div>

            <div className="h-px w-10 bg-slate-300 dark:bg-[#2a3a55]" />

            <span className="text-[10px] font-bold tracking-[1.5px] text-slate-400 dark:text-[#64748b]">
              FIND ME ON
            </span>
          </div>
        </div>

        {/* ═══════════ RIGHT — CODE WINDOW ═══════════ */}
        <div className="order-1 flex justify-center min-[851px]:order-2 min-[851px]:justify-end">
          <div className="relative w-full max-w-[460px]">
            {/* ── Ambient glow behind window ── */}
            <div className="absolute -inset-8 rounded-[2rem] bg-gradient-to-br from-blue-500/25 via-indigo-500/20 to-purple-500/25 blur-3xl" />

            {/* ── Floating tech icons (decorative) ── */}
            <div className="pointer-events-none absolute -left-5 top-8 z-20 hidden min-[521px]:block">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-cyan-500 shadow-lg shadow-cyan-500/20 dark:border-[#1d293e] dark:bg-[#0d1423]">
                <FaReact className="text-[18px]" />
              </div>
            </div>
            <div className="pointer-events-none absolute -right-5 top-24 z-20 hidden min-[521px]:block">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-emerald-500 shadow-lg shadow-emerald-500/20 dark:border-[#1d293e] dark:bg-[#0d1423]">
                <FaNodeJs className="text-[18px]" />
              </div>
            </div>
            <div className="pointer-events-none absolute -right-4 bottom-24 z-20 hidden min-[521px]:block">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-green-600 shadow-lg shadow-green-500/20 dark:border-[#1d293e] dark:bg-[#0d1423]">
                <SiMongodb className="text-[18px]" />
              </div>
            </div>
            <div className="pointer-events-none absolute -left-4 bottom-16 z-20 hidden min-[521px]:block">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-sky-400 shadow-lg shadow-sky-500/20 dark:border-[#1d293e] dark:bg-[#0d1423]">
                <SiTailwindcss className="text-[18px]" />
              </div>
            </div>

            {/* ── Main code window ── */}
            <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1120] shadow-2xl shadow-slate-900/30 dark:border-[#1d293e] dark:shadow-black/60">
              {/* Title bar */}
              <div className="flex items-center justify-between border-b border-slate-800 bg-[#0d1423] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="flex items-center gap-2 rounded-md bg-[#0b1120] px-2.5 py-1 font-mono text-[10px] text-slate-400">
                  <FaCode className="text-[10px] text-blue-400" />
                  developer.js
                </div>
                <div className="flex items-center gap-1 text-slate-600">
                  <FaTerminal className="text-[10px]" />
                </div>
              </div>

              {/* Code body */}
              <div className="overflow-x-auto p-5 font-mono text-[12px] leading-[1.9] min-[521px]:text-[13px]">
                {codeLines.map((line, i) => (
                  <div key={i} className="whitespace-pre">
                    <LineNum n={i + 1} />
                    {line}
                  </div>
                ))}
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between border-t border-slate-800 bg-[#0d1423] px-4 py-2 font-mono text-[10px]">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </span>
                    No errors
                  </span>
                  <span className="text-slate-500">UTF-8</span>
                  <span className="text-slate-500">Ln 8, Col 3</span>
                </div>
                <span className="text-slate-500">JavaScript</span>
              </div>
            </div>

            {/* ── Floating status badge — bottom-left overlay ── */}
            <div className="absolute -bottom-4 -left-4 z-30 hidden min-[521px]:block">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-xl shadow-slate-900/10 dark:border-[#1d293e] dark:bg-[#0d1423]">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 text-white">
                  <FaCode className="text-[12px]" />
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#94a3b8]">
                    Status
                  </p>
                  <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    Open to Work
                  </p>
                </div>
              </div>
            </div>

            {/* ── Floating stat badge — top-right overlay ── */}
            <div className="absolute -right-3 -top-3 z-30 hidden min-[521px]:block">
              <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-lg shadow-slate-900/10 dark:border-[#1d293e] dark:bg-[#0d1423]">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                <span className="text-[10px] font-bold text-slate-700 dark:text-[#d9e0ec]">
                  B.Tech CSE · 2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;