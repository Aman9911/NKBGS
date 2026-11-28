import React from "react";

export const SkeletonBlock = ({ className = "", darkSurface = false }) => (
  <div
    aria-hidden="true"
    className={`${
      darkSurface ? "skeleton-shimmer-navy" : "skeleton-shimmer"
    } rounded-[8px] ${className}`}
  />
);

export const SkeletonMediaCard = ({ aspectClass = "aspect-[4/3]" }) => (
  <div
    aria-hidden="true"
    className="rounded-[12px] overflow-hidden bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.05)] flex flex-col"
  >
    <SkeletonBlock className={`w-full ${aspectClass} rounded-none`} />
    <div className="p-5 space-y-3">
      <div className="w-8 h-[2px] bg-[#C8A96B]/60" />
      <SkeletonBlock className="h-5 w-3/4" />
      <SkeletonBlock className="h-3.5 w-full" />
      <SkeletonBlock className="h-3.5 w-2/3" />
    </div>
  </div>
);
