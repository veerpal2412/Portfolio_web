import { useState, useEffect, useCallback } from "react";
import {
  FaBars,
  FaFileAlt,
  FaMoon,
  FaPaperPlane,
  FaSun,
  FaTimes,
  FaArrowRight,
  FaHome,
  FaUser,
  FaFolderOpen,
  FaCode,
  FaBriefcase,
  FaEnvelope,
} from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "#home", icon: FaHome },
  { name: "About", href: "#about", icon: FaUser },
  { name: "Projects", href: "#projects", icon: FaFolderOpen },
  { name: "Skills", href: "#techstack", icon: FaCode },
  { name: "Experience", href: "#experience", icon: FaBriefcase },
  { name: "Contact", href: "#contact", icon: FaEnvelope },
];

const Navbar = ({ isDark, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  /* ───── Scroll state + progress bar ───── */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 8);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min((y / docHeight) * 100, 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ───── Active section tracking ───── */
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.3, 0.5, 0.7] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => sections.forEach((s) => observer.unobserve(s));
  }, []);

  /* ───── Lock body scroll while menu open ───── */
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  /* ───── Escape closes menu ───── */
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e) => e.key === "Escape" && closeMenu();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen, closeMenu]);

  const isActive = (href) => `#${activeSection}` === href;

  return (
    <>
      <style>{`
        @keyframes navBackdropIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes navPanelIn { from { opacity: 0; transform: translateY(-10px) } to { opacity: 1; transform: translateY(0) } }
        @keyframes navItemIn { from { opacity: 0; transform: translateY(-6px) } to { opacity: 1; transform: translateY(0) } }
      `}</style>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "border-b border-slate-200/70 bg-white/80 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.15)] backdrop-blur-xl dark:border-[#1a2233]/70 dark:bg-[#070b14]/80"
            : "border-b border-slate-200 bg-white dark:border-[#1d293e] dark:bg-[#080d19]"
        }`}
      >
        {/* ─── Scroll progress bar ─── */}
        <div
          className="absolute left-0 top-0 h-[2px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />

        {/* ─── Main bar ─── */}
        <div className="mx-auto flex h-[70px] max-w-[1088px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-0">
          {/* Logo */}
          <a
            href="#home"
            onClick={closeMenu}
            className="group flex min-w-0 items-center gap-2.5"
            aria-label="Veerpal — Home"
          >
            <div className="relative shrink-0">
              <span className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-80" />
              <img
                src="/veerpal.jpg"
                alt="Veerpal"
                className="relative h-10 w-10 rounded-full border-2 border-slate-200 object-cover object-top transition-all duration-300 group-hover:scale-105 dark:border-[#2b3a52]"
              />
              <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-[#070b14]" />
              </span>
            </div>

            <span className="grid gap-0.5 leading-none">
              <strong className="text-[15px] font-extrabold tracking-[0.2px] text-slate-900 dark:text-white">
                Veerpal
              </strong>
              <small className="text-[10px] font-bold uppercase tracking-[1.3px] text-slate-500 dark:text-[#8b96ab]">
                Fullstack Developer
              </small>
            </span>
          </a>

          {/* Desktop nav — icon shown next to label */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-slate-200/80 bg-slate-100/70 p-1 backdrop-blur md:flex dark:border-[#1d293e]/80 dark:bg-[#0c1322]/80"
          >
            {navLinks.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold transition-all duration-300 ${
                    active
                      ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md shadow-blue-500/30"
                      : "text-slate-500 hover:bg-white hover:text-slate-900 dark:text-[#9aa6bd] dark:hover:bg-white/5 dark:hover:text-white"
                  }`}
                >
                  <Icon
                    className={`text-[11px] transition-transform duration-300 group-hover:scale-110 ${
                      active ? "text-white" : "text-slate-400 group-hover:text-blue-500 dark:text-[#6b778d] dark:group-hover:text-blue-400"
                    }`}
                  />
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[15px] text-slate-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/50 hover:text-blue-500 dark:border-[#1d293e] dark:bg-[#0c1322] dark:text-[#9aa6bd] dark:hover:border-blue-400/40 dark:hover:text-blue-400"
            >
              <span
                className={`inline-flex transition-transform duration-500 ${
                  isDark ? "rotate-0" : "rotate-180"
                }`}
              >
                {isDark ? <FaSun /> : <FaMoon />}
              </span>
            </button>

            <a
              href="/veerpal.pdf"
              target="_blank"
              rel="noreferrer"
              className="hidden h-9 items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white px-3.5 text-[12px] font-bold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/60 hover:text-blue-600 sm:inline-flex dark:border-[#1d293e] dark:bg-[#0c1322] dark:text-[#d3daea] dark:hover:border-blue-400/40 dark:hover:text-blue-400"
            >
              <FaFileAlt className="text-[11px]" />
              Resume
            </a>

            <a
              href="#contact"
              className="hidden h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 px-3.5 text-[12px] font-bold text-white shadow-md shadow-blue-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/45 sm:inline-flex"
            >
              <FaPaperPlane className="text-[10px]" />
              Contact
            </a>

            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label="Toggle navigation"
              aria-expanded={isMenuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[15px] text-slate-700 transition-all duration-300 hover:border-blue-400/50 hover:text-blue-500 md:hidden dark:border-[#1d293e] dark:bg-[#0c1322] dark:text-[#9aa6bd]"
            >
              <span
                className={`inline-flex transition-transform duration-300 ${
                  isMenuOpen ? "rotate-90" : "rotate-0"
                }`}
              >
                {isMenuOpen ? <FaTimes /> : <FaBars />}
              </span>
            </button>
          </div>
        </div>

        {/* ─── Mobile menu ─── */}
        {isMenuOpen && (
          <>
            <div
              className="fixed inset-0 top-[70px] z-40 bg-slate-900/30 backdrop-blur-sm md:hidden"
              style={{ animation: "navBackdropIn 0.25s ease-out both" }}
              onClick={closeMenu}
              aria-hidden="true"
            />

            <nav
              aria-label="Mobile"
              className="absolute inset-x-0 top-full z-50 origin-top overflow-hidden border-b border-slate-200 bg-white shadow-2xl shadow-slate-900/10 md:hidden dark:border-[#1d293e] dark:bg-[#070b14]"
              style={{ animation: "navPanelIn 0.28s ease-out both" }}
            >
              <div className="mx-auto max-h-[calc(100vh-70px)] max-w-[1088px] overflow-y-auto px-4 py-5 sm:px-6">
                <p className="mb-2 px-2 text-[10px] font-bold uppercase tracking-[2px] text-slate-400 dark:text-[#5a6578]">
                  Navigation
                </p>

                <div className="flex flex-col gap-1">
                  {navLinks.map((item, idx) => {
                    const active = isActive(item.href);
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={active ? "page" : undefined}
                        style={{
                          animation: "navItemIn 0.3s ease-out both",
                          animationDelay: `${idx * 35}ms`,
                        }}
                        className={`group flex items-center justify-between rounded-xl border px-3.5 py-3 text-[15px] font-semibold transition-all duration-300 ${
                          active
                            ? "border-blue-500/25 bg-blue-500/5 text-blue-600 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-400"
                            : "border-transparent text-slate-700 hover:border-slate-200 hover:bg-slate-50 hover:text-blue-500 dark:text-[#9aa6bd] dark:hover:border-[#1d293e] dark:hover:bg-[#111a2d] dark:hover:text-blue-400"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`grid h-8 w-8 place-items-center rounded-lg text-[13px] transition-all duration-300 ${
                              active
                                ? "bg-gradient-to-br from-blue-500 to-indigo-500 text-white shadow-md shadow-blue-500/25"
                                : "bg-slate-100 text-slate-400 group-hover:bg-blue-500/10 group-hover:text-blue-500 dark:bg-[#131d31] dark:text-[#5a6578]"
                            }`}
                          >
                            <Icon />
                          </span>
                          {item.name}
                        </span>

                        {active ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                        ) : (
                          <FaArrowRight className="text-[10px] text-slate-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-blue-500 dark:text-[#3a465c]" />
                        )}
                      </a>
                    );
                  })}
                </div>

                <div className="my-4 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-[#1d293e]" />

                <div className="flex flex-col gap-2">
                  <a
                    href="/veerpal.pdf"
                    target="_blank"
                    rel="noreferrer"
                    onClick={closeMenu}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-[13px] font-bold text-slate-700 transition-all duration-300 hover:border-blue-400/60 hover:text-blue-600 dark:border-[#1d293e] dark:bg-transparent dark:text-[#d3daea] dark:hover:border-blue-400/40 dark:hover:text-blue-400"
                  >
                    <FaFileAlt className="text-[11px]" />
                    View Resume
                  </a>

                  <a
                    href="#contact"
                    onClick={closeMenu}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-[13px] font-bold text-white shadow-md shadow-blue-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/45"
                  >
                    <FaPaperPlane className="text-[10px]" />
                    Get in Touch
                  </a>
                </div>
              </div>
            </nav>
          </>
        )}
      </header>
    </>
  );
};

export default Navbar;