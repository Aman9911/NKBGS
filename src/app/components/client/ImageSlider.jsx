"use client";
import React, { memo, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Keyboard, Navigation, Pagination } from "swiper/modules";
import Image from "next/image";

const ImageSlider = ({ images = [], isAutoplayEnabled = true }) => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const validImages = images.filter(Boolean);
  const hasMultiple = validImages.length > 1;

  if (validImages.length === 0) {
    return null;
  }

  return (
    <div className="w-full space-y-3">
      <div className="relative w-full rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-2 sm:p-3">
        {hasMultiple && (
          <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#10243A]/85 border border-[#C8A96B]/50 font-nav text-[11px] font-semibold text-[#C8A96B] backdrop-blur-sm pointer-events-none">
            {activeIndex + 1} / {validImages.length}
          </span>
        )}

        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex);
          }}
          spaceBetween={20}
          centeredSlides={true}
          loop={hasMultiple}
          slidesPerGroup={1}
          slidesPerView={1}
          keyboard={{ enabled: true }}
          autoplay={
            isAutoplayEnabled && hasMultiple
              ? {
                  delay: 6000,
                  disableOnInteraction: false,
                }
              : false
          }
          pagination={
            hasMultiple
              ? {
                  clickable: true,
                }
              : false
          }
          navigation={hasMultiple}
          modules={[Autoplay, Keyboard, Pagination, Navigation]}
          className="mySwiper relative w-full h-[52vh] sm:h-[60vh] max-h-[560px]"
        >
          {validImages.map((image, index) => (
            <SwiperSlide key={`${image}-${index}`}>
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={image}
                  alt={`Slide ${index + 1}`}
                  fill
                  sizes="(max-width: 1024px) 92vw, 900px"
                  quality={95}
                  priority={index === 0}
                  className="object-contain rounded-[6px]"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {hasMultiple && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {validImages.map((thumb, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`thumb-${idx}`}
                type="button"
                aria-label={`View photo ${idx + 1}`}
                onClick={() => swiperRef.current?.slideToLoop(idx)}
                className={`relative shrink-0 w-16 h-12 rounded-[6px] overflow-hidden border-2 transition-all cursor-pointer ${
                  isActive
                    ? "border-[#C8A96B] scale-[1.03] shadow-sm"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={thumb}
                  alt={`Thumbnail ${idx + 1}`}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default memo(ImageSlider);
