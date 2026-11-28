import imageUploadService from "@/appwrite/imageUploadService";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import Image from "next/image";
import React from "react";

const StudentCard = ({ data, tag }) => {
  if (tag === "loading") {
    return (
      <div className="flex flex-col items-center p-4 relative w-[16.5rem] sm:w-[17rem] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] rounded-[12px] shadow-[0_6px_24px_rgba(16,36,58,0.05)]">
        <SkeletonBlock className="rounded-[10px] h-60 w-full" />
        <SkeletonBlock className="h-5 w-36 mt-3.5" />
        <SkeletonBlock className="h-6 w-20 rounded-full mt-2" />
        <SkeletonBlock className="h-3.5 w-32 mt-2" />
      </div>
    );
  }

  return (
    <div className="group flex flex-col items-center p-4 relative w-[16.5rem] sm:w-[17rem] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] rounded-[12px] shadow-[0_6px_24px_rgba(16,36,58,0.06)] hover:shadow-[0_12px_30px_rgba(16,36,58,0.12)] hover:-translate-y-1 transition-all duration-300">
      {tag && (
        <Image
          height={1200}
          width={1200}
          alt="positionTag"
          src={`/images/position/${
            data.position === 1
              ? "first.png"
              : data.position === 2
              ? "second.png"
              : "third.png"
          }`}
          className="w-14 h-16 left-2 top-2 absolute z-10 drop-shadow-md"
        />
      )}

      <div className="w-full h-60 rounded-[10px] overflow-hidden border border-[#E5E0D5] dark:border-[#1E354D] bg-[#F7F4EC] dark:bg-[#0B1C2B]">
        <Image
          width={1200}
          height={1200}
          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
          src={imageUploadService.getPreview(data?.photo).href}
          alt={data?.name || "Student image"}
        />
      </div>

      <p className="font-serif text-[#10243A] dark:text-white text-lg font-semibold mt-3.5 text-center leading-snug">
        {data?.name}
      </p>

      {data?.percentage && (
        <span className="mt-2 inline-flex items-center px-3 py-0.5 rounded-full bg-[#10243A] dark:bg-[#0B1C2B] border border-[#C8A96B]/60 font-nav text-[#C8A96B] text-sm font-bold">
          {data?.percentage}%
        </span>
      )}

      {(data?.heading1 || data?.heading2) && (
        <div className="mt-2.5 pt-2.5 border-t border-[#E5E0D5] dark:border-[#1E354D] w-full text-center space-y-0.5">
          {data?.heading1 && (
            <p className="text-[#687887] dark:text-[#CBD5E1] text-xs sm:text-sm font-medium">
              {data?.heading1}
            </p>
          )}
          {data?.heading2 && (
            <p className="text-[#687887] dark:text-[#94A3B8] text-xs font-medium">
              {data?.heading2}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default StudentCard;
