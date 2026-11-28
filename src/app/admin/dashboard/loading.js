import { SkeletonBlock } from "@/app/components/ui/Skeleton";

const DashboardLoading = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading dashboard module"
      className="space-y-6"
    >
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div className="space-y-2">
            <SkeletonBlock className="h-3 w-28" />
            <SkeletonBlock className="h-7 w-56" />
          </div>
          <div className="flex items-center gap-2.5">
            <SkeletonBlock className="h-9 w-28 rounded-[8px]" />
            <SkeletonBlock className="h-9 w-36 rounded-[8px]" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-4 space-y-3"
            >
              <SkeletonBlock className="aspect-[4/3] w-full rounded-[8px]" />
              <SkeletonBlock className="h-5 w-3/4" />
              <SkeletonBlock className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DashboardLoading;
