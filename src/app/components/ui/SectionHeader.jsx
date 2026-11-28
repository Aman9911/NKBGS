import React from "react";

const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  align = "center",
  dark = false,
  className = "",
}) => {
  const isCenter = align === "center";

  return (
    <div
      className={`${
        isCenter ? "text-center mx-auto max-w-2xl" : "text-left max-w-2xl"
      } mb-10 md:mb-12 ${className}`}
    >
      {eyebrow && (
        <div
          className={`flex items-center gap-3 mb-3 ${
            isCenter ? "justify-center" : "justify-start"
          }`}
        >
          <span className="h-[1px] w-7 bg-[#C8A96B]" />
          <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
            {eyebrow}
          </span>
          {isCenter && <span className="h-[1px] w-7 bg-[#C8A96B]" />}
        </div>
      )}

      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.18] ${
          dark ? "text-white" : "text-[#10243A] dark:text-white"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3.5 text-sm sm:text-base leading-relaxed ${
            dark
              ? "text-[#E5E0D5]/85"
              : "text-[#687887] dark:text-[#CBD5E1]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
