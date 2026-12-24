const SectionHeading = ({
  title,
  highlight,
  subtitle,
  eyebrow,
  align = "left",
  action,
  className = "",
}) => {
  const isCenter = align === "center";

  return (
    <div
      className={`relative mb-10 ${
        isCenter ? "text-center" : "text-left"
      } ${className}`}
    >
      {/* ─── Top row: accent line + optional eyebrow + optional action ─── */}
      <div
        className={`mb-3 flex items-center gap-3 ${
          isCenter ? "justify-center" : "justify-between"
        }`}
      >
        <div className="flex items-center gap-2.5">
          {/* Gradient accent bar */}
          <span className="h-[2px] w-7 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />

          {/* Eyebrow label (shows only when passed) */}
          {eyebrow && (
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-blue-500" />
              <span className="text-[10px] font-bold uppercase tracking-[2.5px] text-blue-600 dark:text-blue-400">
                {eyebrow}
              </span>
            </span>
          )}

          {/* Mirroring accent on the right when centered */}
          {isCenter && (
            <span className="h-[2px] w-7 rounded-full bg-gradient-to-l from-blue-500 to-indigo-500" />
          )}
        </div>

        {/* Optional action (button, link, "View all", etc.) */}
        {action && <div className="shrink-0">{action}</div>}
      </div>

      {/* ─── Title ─── */}
      <h2 className="text-[32px] font-extrabold leading-[1.15] tracking-[-0.8px] text-slate-900 dark:text-white sm:text-[36px] md:text-[42px]">
        {title}
        {highlight && (
          <>
            {" "}
            <span className="bg-gradient-to-r from-[#3987ff] via-[#6f7fff] to-[#8985ff] bg-clip-text text-transparent">
              {highlight}
            </span>
          </>
        )}
      </h2>

      {/* ─── Subtitle ─── */}
      {subtitle && (
        <p
          className={`mt-3 text-[13px] leading-[1.7] text-slate-600 dark:text-[#b8c9e6] sm:text-[14px] ${
            isCenter ? "mx-auto max-w-[560px]" : "max-w-[560px]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;