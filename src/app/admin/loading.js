import { SkeletonBlock } from "@/app/components/ui/Skeleton";

const AdminRouteLoading = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading admin portal"
      className="min-h-screen w-full bg-[#F7F4EC] dark:bg-[#0B1C2B] flex items-center justify-center px-4 py-10"
    >
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[100] h-[3px] overflow-hidden pointer-events-none"
      >
        <div className="h-full w-2/5 bg-gradient-to-r from-[#B59454] via-[#E6CA8B] to-[#C8A96B] shadow-[0_0_12px_rgba(200,169,107,0.95)] animate-gold-shimmer" />
      </div>

      <div className="w-full max-w-4xl rounded-[16px] overflow-hidden bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_20px_50px_rgba(16,36,58,0.1)] grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 bg-[#10243A] dark:bg-[#081523] p-8 space-y-5">
          <div className="flex items-center gap-3.5">
            <SkeletonBlock darkSurface className="w-14 h-14 rounded-full shrink-0" />
            <div className="space-y-2 flex-1">
              <SkeletonBlock darkSurface className="h-3 w-24" />
              <SkeletonBlock darkSurface className="h-5 w-44" />
            </div>
          </div>
          <div className="w-12 h-[2px] bg-[#C8A96B]/60" />
          <SkeletonBlock darkSurface className="h-7 w-3/4" />
          <SkeletonBlock darkSurface className="h-4 w-full" />
          <SkeletonBlock darkSurface className="h-4 w-5/6" />
        </div>
        <div className="lg:col-span-7 p-8 sm:p-10 space-y-5">
          <SkeletonBlock className="h-3.5 w-24" />
          <SkeletonBlock className="h-7 w-56" />
          <SkeletonBlock className="h-10 w-full rounded-[8px]" />
          <SkeletonBlock className="h-10 w-full rounded-[8px]" />
          <SkeletonBlock className="h-11 w-full rounded-[8px]" />
        </div>
      </div>
    </div>
  );
};

export default AdminRouteLoading;
