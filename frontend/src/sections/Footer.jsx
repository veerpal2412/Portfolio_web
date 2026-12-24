import React from "react";
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaArrowUp,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCode,
} from "react-icons/fa";

const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      icon: <FaGithub />,
      url: "https://github.com/veerpal2412",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedinIn />,
      url: "https://www.linkedin.com/in/veerpal-b80584321/",
    },
    {
      name: "Email",
      icon: <FaEnvelope />,
      url: "mailto:veerpal7267@gmail.com",
    },
  ];

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-white text-slate-600 transition-colors duration-300 dark:border-[#1d293e] dark:bg-[#080d19] dark:text-[#a6b1c7]">
      {/* Top gradient accent line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />

      {/* Ambient glow */}
      <div className="pointer-events-none absolute -bottom-[200px] left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-blue-500/[0.05] opacity-0 blur-[120px] dark:opacity-100" />

      <div className="relative mx-auto w-full max-w-[1088px] px-[18px] min-[851px]:px-7 min-[1150px]:px-0">
        {/* ═══════════ MAIN FOOTER GRID ═══════════ */}
        <div className="grid grid-cols-1 gap-10 py-14 min-[521px]:grid-cols-2 min-[851px]:grid-cols-[1.6fr_1fr_1.2fr_1fr] min-[851px]:gap-8 min-[851px]:py-16">
          {/* ─── Column 1: Brand (Circular logo + Name) ─── */}
          <div className="min-[521px]:col-span-2 min-[851px]:col-span-1">
            <a
              href="#home"
              className="group inline-flex items-center gap-3"
              aria-label="Veerpal — Home"
            >
              {/* Circular logo */}
              <div className="relative">
                {/* Glow behind circle */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#4a91ff] via-[#6f7fff] to-[#a384ff] opacity-70 blur-md transition-opacity duration-300 group-hover:opacity-100" />

                {/* Gradient ring + circular image */}
                <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#4a91ff] via-[#6f7fff] to-[#a384ff] p-[2px] shadow-md shadow-blue-500/30">
                  <div className="h-full w-full overflow-hidden rounded-full bg-white dark:bg-[#080d19]">
                    <img
                      src="/veerpal.jpg"
                      alt="Veerpal"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>

              {/* Name */}
              <span className="flex items-baseline gap-1 text-[22px] font-extrabold tracking-[-0.5px] text-slate-900 dark:text-white">
                <span className="bg-gradient-to-r from-[#4a91ff] via-[#6f7fff] to-[#a384ff] bg-clip-text text-transparent">
                  Veerpal
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              </span>
            </a>

            <p className="mt-5 max-w-[320px] text-[13px] leading-[1.7] text-slate-500 dark:text-[#a6b1c7]">
              Frontend Developer &amp; MERN Stack enthusiast crafting clean,
              responsive, user-focused web experiences from Noida, India.
            </p>

            {/* Availability pill */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-3 py-1.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              Available for work
            </div>
          </div>

          {/* ─── Column 2: Quick Links ─── */}
          <div>
            <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[1.5px] text-slate-400 dark:text-[#64748b]">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-600 transition-colors hover:text-blue-500 dark:text-[#a6b1c7] dark:hover:text-blue-400"
                  >
                    <span className="h-px w-0 bg-blue-500 transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ─── Column 3: Get in Touch ─── */}
          <div>
            <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[1.5px] text-slate-400 dark:text-[#64748b]">
              Get in Touch
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:veerpal7267@gmail.com"
                  className="group flex items-start gap-2.5 text-[13px] text-slate-600 transition-colors hover:text-blue-500 dark:text-[#a6b1c7] dark:hover:text-blue-400"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-blue-500/10 text-blue-500 transition-colors group-hover:bg-blue-500 group-hover:text-white dark:bg-blue-400/10 dark:text-blue-400">
                    <FaEnvelope className="text-[11px]" />
                  </span>
                  <span className="break-all pt-1">veerpal7267@gmail.com</span>
                </a>
              </li>

              <li>
                <div className="flex items-start gap-2.5 text-[13px] text-slate-600 dark:text-[#a6b1c7]">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-purple-500/10 text-purple-500 dark:bg-purple-400/10 dark:text-purple-400">
                    <FaMapMarkerAlt className="text-[11px]" />
                  </span>
                  <span className="pt-1">Noida, Uttar Pradesh, India</span>
                </div>
              </li>

              <li>
                <a
                  href="#contact"
                  className="group flex items-start gap-2.5 text-[13px] text-slate-600 transition-colors hover:text-blue-500 dark:text-[#a6b1c7] dark:hover:text-blue-400"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-500 transition-colors group-hover:bg-emerald-500 group-hover:text-white dark:bg-emerald-400/10 dark:text-emerald-400">
                    <FaPaperPlane className="text-[10px]" />
                  </span>
                  <span className="pt-1">Send a message →</span>
                </a>
              </li>
            </ul>
          </div>

          {/* ─── Column 4: Connect ─── */}
          <div>
            <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[1.5px] text-slate-400 dark:text-[#64748b]">
              Connect
            </h4>
            <p className="mb-3 text-[12px] leading-[1.6] text-slate-500 dark:text-[#8492aa]">
              Find me on these platforms
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.name === "Email" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[13px] text-slate-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500 hover:bg-blue-500 hover:text-white hover:shadow-lg hover:shadow-blue-500/30 dark:border-[#26344d] dark:bg-[#111a2d] dark:text-[#b8c9e6] dark:hover:border-blue-500 dark:hover:bg-blue-500 dark:hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ═══════════ BOTTOM BAR ═══════════ */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 py-6 dark:border-[#1d293e] min-[521px]:flex-row">
          <p className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-[#8492aa] min-[521px]:justify-start">
            <span>© 2026</span>
            <span className="font-bold text-slate-900 dark:text-white">
              Veerpal
            </span>
            <span className="text-slate-300 dark:text-[#475569]">·</span>
            <span className="flex items-center gap-1">
              Built with
              <FaCode className="text-[9px] text-blue-500" />
              React &amp; Tailwind
            </span>
          </p>

          <button
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[1.5px] text-slate-500 transition-colors hover:text-blue-500 dark:text-[#8492aa] dark:hover:text-blue-400"
          >
            Back to top
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-blue-500 group-hover:bg-blue-500 group-hover:text-white dark:border-[#26344d]">
              <FaArrowUp className="text-[9px]" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;