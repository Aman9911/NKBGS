"use client";
import { SkeletonBlock, SkeletonMediaCard } from "@/app/components/ui/Skeleton";

const AdminLoader = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading dashboard module"
      className="space-y-6"
    >
      {/* Top Champagne Gold Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[100] h-[3px] overflow-hidden pointer-events-none"
      >
        <div className="h-full w-2/5 bg-gradient-to-r from-[#B59454] via-[#E6CA8B] to-[#C8A96B] shadow-[0_0_12px_rgba(200,169,107,0.95)] animate-gold-shimmer" />
      </div>

      {/* Action / Upload Panel Skeleton */}
      <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-2">
            <SkeletonBlock className="h-3 w-32" />
            <SkeletonBlock className="h-6 w-52" />
          </div>
          <SkeletonBlock className="h-9 w-28 rounded-[8px]" />
        </div>
        <SkeletonBlock className="h-24 w-full rounded-[12px]" />
      </div>

      {/* Content Grid Skeleton */}
      <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-6 space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <SkeletonBlock className="h-6 w-44" />
          <SkeletonBlock className="h-7 w-24 rounded-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          <SkeletonMediaCard aspectClass="h-48" />
          <SkeletonMediaCard aspectClass="h-48" />
          <SkeletonMediaCard aspectClass="h-48" />
        </div>
      </div>
    </div>
  );
};

export default AdminLoader;
