"use client";

import React, { memo } from "react";
import { IoMoonOutline, IoSunnyOutline } from "react-icons/io5";
import { useTheme } from "./ThemeProvider";

const ThemeToggle = ({ className = "" }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-[8px] border border-[#C8A96B]/40 bg-[#10243A] text-[#C8A96B] hover:bg-[#193452] hover:border-[#C8A96B] transition-all duration-[250ms] shrink-0 ${className}`}
    >
      {isDark ? (
        <IoSunnyOutline className="w-4 h-4" />
      ) : (
        <IoMoonOutline className="w-4 h-4" />
      )}
    </button>
  );
};

export default memo(ThemeToggle);
