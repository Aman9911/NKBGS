import Image from "next/image";
import React from "react";

const VisionCard = ({
  heading,
  eyebrow,
  content,
  pic,
  writer,
  isPortrait = false,
  isCrest = false,
  pillars = [],
}) => {
  const paragraphs = Array.isArray(content) ? content : [content];

  return (
    <article className="rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] bg-white dark:bg-[#10243A] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10 lg:p-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Text Content */}
        <div className={pic ? "lg:col-span-7 space-y-5" : "lg:col-span-12 space-y-5"}>
          <div>
            {eyebrow && (
              <div className="flex items-center gap-3 mb-2.5">
                <span className="h-[1px] w-7 bg-[#C8A96B]" />
                <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                  {eyebrow}
                </span>
              </div>
            )}
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#10243A] dark:text-white tracking-tight">
              {heading}
            </h2>
            <div className="w-12 h-[2px] bg-[#C8A96B] mt-3.5" />
          </div>

          <div className="space-y-4 text-sm sm:text-base leading-[1.85] text-[#263445] dark:text-[#E5E0D5]">
            {paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {pillars.length > 0 && (
            <div className="pt-3 flex flex-wrap gap-2">
              {pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="px-3.5 py-1.5 rounded-[8px] font-nav text-xs font-semibold bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B] border border-[#E5E0D5] dark:border-[#C8A96B]/30"
                >
                  {pillar}
                </span>
              ))}
            </div>
          )}

          {writer && (
            <div className="pt-4 border-t border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-between">
              <div>
                <p className="font-serif text-lg font-semibold text-[#10243A] dark:text-white">
                  {writer}
                </p>
                <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A96B] mt-0.5">
                  N.K. Bagrodia Global School
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Framed Editorial Media */}
        {pic && (
          <div className="lg:col-span-5">
            {isCrest ? (
              <div className="rounded-[12px] bg-[#10243A] border border-[#C8A96B]/50 p-10 flex flex-col items-center justify-center text-center shadow-inner">
                <div className="relative w-40 h-40 rounded-full bg-white p-3 border-2 border-[#C8A96B] shadow-lg">
                  <Image
                    src={pic}
                    alt={heading}
                    fill
                    sizes="160px"
                    className="object-contain p-2"
                  />
                </div>
                <p className="font-serif text-lg font-semibold text-white mt-5">
                  N.K. Bagrodia Global School
                </p>
                <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A96B] mt-1">
                  Experiential Learning • Grace • Future
                </span>
              </div>
            ) : (
              <div className="p-2.5 rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D]">
                <div
                  className={`relative w-full overflow-hidden rounded-[8px] bg-[#10243A] ${
                    isPortrait ? "aspect-[4/4] max-w-[360px] mx-auto" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={pic}
                    alt={writer || heading}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className={`object-cover ${isPortrait ? "object-top" : "object-[50%_28%]"}`}
                  />
                </div>
                {writer && (
                  <p className="pt-3 pb-1 text-center font-serif text-base font-semibold text-[#10243A] dark:text-white">
                    {writer}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default VisionCard;
