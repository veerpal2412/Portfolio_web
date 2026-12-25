import { useState } from "react";

import {
  FaEnvelope,
  FaCopy,
  FaExternalLinkAlt,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const email = "veerpal7267@gmail.com";

  // Copy email address to clipboard
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  // Handle contact form submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const contactData = {
      name: (formData.get("name") || "").trim(),
      email: (formData.get("email") || "").trim(),
      subject: (formData.get("subject") || "").trim(),
      message: (formData.get("message") || "").trim(),
      website: (formData.get("website") || "").trim(), // honeypot
    };

    // Honeypot short-circuit (bot filled hidden field)
    if (contactData.website) {
      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });
      form.reset();
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(
        "https://portfolio-backend-five-teal.vercel.app/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: contactData.name,
            email: contactData.email,
            subject: contactData.subject,
            message: contactData.message,
            website: contactData.website,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        const errorMap = {
          RATE_LIMITED: "Too many attempts. Please try again in 15 minutes.",
          INVALID_INPUT: "Please check your inputs and try again.",
          INVALID_EMAIL: "That email address doesn't look right.",
          SEND_FAILED:
            "Couldn't send right now. Please email me directly at veerpal7267@gmail.com.",
        };
        throw new Error(
          errorMap[result.code] || result.message || "Failed to send message"
        );
      }

      setStatus({
        type: "success",
        message: result.message || "Your message has been sent successfully!",
      });
      form.reset();
    } catch (error) {
      console.error("Contact Form Error:", error);
      setStatus({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative isolate min-h-screen overflow-hidden border-t border-slate-200 bg-slate-50 text-slate-900 transition-colors duration-300 dark:border-[#1d293e] dark:bg-[#0d1423] dark:text-white"
    >
      {/* Background glow effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-[180px] -top-[180px] h-[500px] w-[500px] rounded-full bg-blue-500/[0.10] opacity-0 blur-[130px] dark:opacity-100" />
        <div className="absolute -bottom-[200px] -right-[150px] h-[500px] w-[500px] rounded-full bg-indigo-500/[0.08] opacity-0 blur-[140px] dark:opacity-100" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1088px] px-[18px] py-[65px] min-[851px]:px-7 min-[851px]:py-[85px] min-[1150px]:px-0">
        {/* Top heading */}
        <div className="mb-[45px] max-w-[600px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-3 py-1 text-[11px] font-semibold text-emerald-600 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for opportunities
          </span>

          <h2 className="mt-4 text-[34px] font-bold leading-[1.15] tracking-[-1px] min-[521px]:text-[42px]">
            Let&apos;s build something{" "}
            <span className="bg-gradient-to-r from-[#3987ff] to-[#8985ff] bg-clip-text text-transparent">
              great together
            </span>
          </h2>

          <p className="mt-3 text-[14px] leading-[1.7] text-slate-600 dark:text-[#b8c9e6] min-[521px]:text-[15px]">
            Have a project in mind, a role to fill, or just want to say hi?
            Drop me a message — I typically reply within 24 hours.
          </p>
        </div>

        {/* Main contact layout */}
        <div className="grid grid-cols-1 items-start gap-[35px] min-[851px]:grid-cols-[0.85fr_1.15fr] min-[851px]:gap-[48px]">
          {/* ===================== LEFT COLUMN ===================== */}
          <div className="space-y-[18px]">
            {/* Direct email card */}
            <div className="rounded-[13px] border border-slate-200 bg-white p-[18px] shadow-sm transition-shadow hover:shadow-md dark:border-[#1c293d] dark:bg-[#0d1423]">
              <div className="mb-[12px] flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500">
                  <FaEnvelope className="text-[13px]" />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.6px] text-slate-500 dark:text-[#a6b1c7]">
                    DIRECT EMAIL
                  </p>
                  <p className="text-[10px] text-slate-400 dark:text-[#64748b]">
                    Fastest way to reach me
                  </p>
                </div>
              </div>

              {/* Email address row */}
              <div className="flex h-[50px] items-center justify-between gap-3 rounded-[8px] border border-slate-200 bg-slate-50 px-[12px] dark:border-[#1c293d] dark:bg-[#080d19]">
                <span className="break-all text-[12px] font-semibold text-slate-800 dark:text-white">
                  {email}
                </span>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className={`flex shrink-0 cursor-pointer items-center gap-1 rounded-md px-2 py-1.5 text-[11px] font-medium transition-all ${
                    copied
                      ? "text-green-500"
                      : "text-slate-500 hover:bg-slate-200/60 hover:text-blue-500 dark:text-[#b8c9e6] dark:hover:bg-[#1c293d]"
                  }`}
                >
                  {copied ? (
                    <>
                      <FaCheckCircle className="text-[12px]" />
                      Copied
                    </>
                  ) : (
                    <FaCopy className="text-[13px]" />
                  )}
                </button>
              </div>

              {/* Open in mail */}
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=Portfolio%20Inquiry`}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-[10px] flex h-[40px] items-center justify-center gap-[8px] rounded-[7px] bg-[#3b82f6] text-[11px] font-bold tracking-[0.4px] text-white transition-all hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/25"
              >
                <FaEnvelope className="text-[11px] transition-transform group-hover:-translate-y-0.5" />
                OPEN IN MAIL CLIENT
              </a>
            </div>

            {/* Social links */}
            <div className="grid grid-cols-2 gap-[12px]">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/veerpal-b80584321/"
                target="_blank"
                rel="noreferrer"
                className="group flex min-w-0 flex-col gap-3 rounded-[12px] border border-slate-200 bg-white p-[15px] transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10 dark:border-[#1c293d] dark:bg-[#0d1423] dark:hover:border-blue-500"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500 transition-colors group-hover:bg-blue-500 group-hover:text-white">
                    <FaLinkedin className="text-[15px]" />
                  </div>
                  <FaExternalLinkAlt className="text-[10px] text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-500" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-bold text-slate-800 dark:text-white">
                    LinkedIn
                  </p>
                  <p className="mt-[2px] truncate text-[10px] text-slate-500 dark:text-[#a6b1c7]">
                    /veerpal-b80584321
                  </p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/veerpal2412"
                target="_blank"
                rel="noreferrer"
                className="group flex min-w-0 flex-col gap-3 rounded-[12px] border border-slate-200 bg-white p-[15px] transition-all duration-300 hover:-translate-y-1 hover:border-slate-800 hover:shadow-lg hover:shadow-slate-500/10 dark:border-[#1c293d] dark:bg-[#0d1423] dark:hover:border-slate-400"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800/10 text-slate-800 transition-colors group-hover:bg-slate-800 group-hover:text-white dark:bg-white/10 dark:text-white dark:group-hover:bg-white dark:group-hover:text-slate-900">
                    <FaGithub className="text-[15px]" />
                  </div>
                  <FaExternalLinkAlt className="text-[10px] text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-800 dark:group-hover:text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-bold text-slate-800 dark:text-white">
                    GitHub
                  </p>
                  <p className="mt-[2px] truncate text-[10px] text-slate-500 dark:text-[#a6b1c7]">
                    /veerpal2412
                  </p>
                </div>
              </a>
            </div>

            {/* Response time hint */}
            <div className="flex items-start gap-3 rounded-[12px] border border-dashed border-slate-300 bg-slate-100/50 p-[14px] dark:border-[#1c293d] dark:bg-[#0a1120]">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500">
                <FaPaperPlane className="text-[12px]" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-800 dark:text-white">
                  Quick responses
                </p>
                <p className="mt-[2px] text-[10px] leading-[1.5] text-slate-500 dark:text-[#a6b1c7]">
                  Replies within 24 business hours — usually much sooner.
                </p>
              </div>
            </div>
          </div>

          {/* ===================== RIGHT COLUMN ===================== */}
          <div className="relative rounded-[15px] border border-slate-200 bg-white p-[22px] shadow-sm dark:border-[#1c293d] dark:bg-[#0d1423] min-[521px]:p-[30px]">
            {/* Gradient accent bar */}
            <div className="absolute left-0 top-6 h-12 w-[3px] rounded-r-full bg-gradient-to-b from-blue-500 to-indigo-500" />

            {/* Form heading */}
            <h3 className="text-[20px] font-bold text-slate-900 dark:text-white">
              Send a Message
            </h3>
            <p className="mt-[5px] text-[12px] text-slate-500 dark:text-[#b8c9e6]">
              Fill out the form and I&apos;ll get back to you.
            </p>

            {/* Contact form */}
            <form onSubmit={handleSubmit} className="mt-[24px]">
              {/* Honeypot field — hidden from humans, catches bots */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "-9999px",
                  width: "1px",
                  height: "1px",
                  overflow: "hidden",
                }}
              >
                <label htmlFor="contact-website">
                  Leave this field empty
                </label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* Name and email */}
              <div className="grid grid-cols-1 gap-[16px] min-[521px]:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-[7px] block text-[10px] font-bold tracking-[0.6px] text-slate-600 dark:text-[#b8c9e6]"
                  >
                    NAME <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Your name"
                    required
                    maxLength={100}
                    className="h-[44px] w-full rounded-[8px] border border-slate-200 bg-slate-50 px-[13px] text-[12px] text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-[#1c293d] dark:bg-[#080d19] dark:text-white dark:placeholder:text-[#64748b] dark:hover:border-[#2a3a55] dark:focus:bg-[#080d19]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-[7px] block text-[10px] font-bold tracking-[0.6px] text-slate-600 dark:text-[#b8c9e6]"
                  >
                    EMAIL <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    maxLength={254}
                    className="h-[44px] w-full rounded-[8px] border border-slate-200 bg-slate-50 px-[13px] text-[12px] text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-[#1c293d] dark:bg-[#080d19] dark:text-white dark:placeholder:text-[#64748b] dark:hover:border-[#2a3a55] dark:focus:bg-[#080d19]"
                  />
                </div>
              </div>

              {/* Subject field */}
              <div className="mt-[18px]">
                <label
                  htmlFor="contact-subject"
                  className="mb-[7px] block text-[10px] font-bold tracking-[0.6px] text-slate-600 dark:text-[#b8c9e6]"
                >
                  SUBJECT <span className="text-red-500">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Project inquiry, collaboration, or opportunity..."
                  required
                  maxLength={200}
                  className="h-[44px] w-full rounded-[8px] border border-slate-200 bg-slate-50 px-[13px] text-[12px] text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-[#1c293d] dark:bg-[#080d19] dark:text-white dark:placeholder:text-[#64748b] dark:hover:border-[#2a3a55] dark:focus:bg-[#080d19]"
                />
              </div>

              {/* Message field */}
              <div className="mt-[18px]">
                <label
                  htmlFor="contact-message"
                  className="mb-[7px] block text-[10px] font-bold tracking-[0.6px] text-slate-600 dark:text-[#b8c9e6]"
                >
                  MESSAGE <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project, role, or question..."
                  required
                  maxLength={5000}
                  className="min-h-[130px] w-full resize-y rounded-[8px] border border-slate-200 bg-slate-50 px-[13px] py-[12px] text-[12px] leading-[1.6] text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-[#1c293d] dark:bg-[#080d19] dark:text-white dark:placeholder:text-[#64748b] dark:hover:border-[#2a3a55] dark:focus:bg-[#080d19]"
                />
              </div>

              {/* Success / error message */}
              {status.message && (
                <div
                  role={status.type === "success" ? "status" : "alert"}
                  aria-live="polite"
                  className={`mt-[18px] flex items-start gap-2 rounded-[8px] px-[13px] py-[11px] text-[11px] font-medium ${
                    status.type === "success"
                      ? "border border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400"
                      : "border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
                  }`}
                >
                  {status.type === "success" ? (
                    <FaCheckCircle className="mt-[1px] shrink-0 text-[12px]" />
                  ) : (
                    <FaExclamationCircle className="mt-[1px] shrink-0 text-[12px]" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="group mt-[22px] flex h-[46px] w-full items-center justify-center gap-[8px] rounded-[8px] bg-[#3b82f6] px-[27px] text-[11px] font-bold tracking-[0.6px] text-white transition-all hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:opacity-60 min-[521px]:w-auto"
              >
                {loading ? (
                  <>
                    <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    SENDING...
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="text-[11px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    SEND MESSAGE
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;