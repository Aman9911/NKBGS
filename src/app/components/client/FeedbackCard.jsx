import Image from "next/image";
import { memo } from "react";

const FeedbackCard = ({ name, clas, img, feedback }) => {
  return (
    <article
      className="h-full flex flex-col justify-between rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-7 text-left transition-all duration-[250ms] hover:border-[#C8A96B]"
      data-aos="fade-up"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#C8A96B]/30 text-[#C8A96B]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
            </svg>
          </span>
          <div className="flex items-center gap-0.5 text-[#C8A96B] text-sm tracking-widest">
            {"★★★★★"}
          </div>
        </div>

        <p className="text-sm sm:text-base text-[#263445] dark:text-[#E5E0D5] leading-[1.75]">
          &ldquo;{feedback}&rdquo;
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-[#E5E0D5] dark:border-[#1E354D] flex items-center gap-3.5">
        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#C8A96B]/70 shrink-0 bg-[#F7F4EC] dark:bg-[#0B1C2B]">
          <Image
            src={img}
            alt={name}
            fill
            sizes="48px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <h3 className="font-serif text-base font-semibold text-[#10243A] dark:text-white truncate">
            {name}
          </h3>
          <p className="font-nav text-xs font-semibold text-[#C8A96B] uppercase tracking-wider mt-0.5">
            Class {clas}
          </p>
        </div>
      </div>
    </article>
  );
};

export default memo(FeedbackCard);
