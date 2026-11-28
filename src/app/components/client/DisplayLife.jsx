import Image from "next/image";
import React, { memo } from "react";

const DisplayLife = ({ name, image }) => {
  return (
    <div
      className="group relative aspect-[3/4] w-full overflow-hidden rounded-[12px] bg-[#0B1C2B] border border-[#C8A96B]/40 shadow-md transition-all duration-[250ms] hover:border-[#C8A96B]"
      data-aos="fade-up"
    >
      <Image
        alt={`${name} at NKBGS`}
        src={image}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,36,58,0.45) 0%, rgba(16,36,58,0.2) 45%, rgba(16,36,58,0.92) 100%)",
        }}
      />

      {/* Prominent IMPACT Monogram */}
      <div className="absolute top-3.5 left-3.5 w-11 h-11 rounded-[10px] bg-[#10243A]/90 border border-[#C8A96B]/70 flex items-center justify-center shadow-md transition-transform duration-[250ms] group-hover:scale-105">
        <span className="font-serif text-2xl font-bold text-[#C8A96B] leading-none">
          {name[0]}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-4 text-left">
        <div className="h-[2px] w-7 bg-[#C8A96B] mb-2 transition-all duration-[250ms] group-hover:w-11" />
        <h3 className="font-serif text-base sm:text-lg font-semibold text-white tracking-wide">
          <span className="text-[#C8A96B]">{name[0]}</span>
          {name.slice(1)}
        </h3>
      </div>
    </div>
  );
};

export default memo(DisplayLife);
