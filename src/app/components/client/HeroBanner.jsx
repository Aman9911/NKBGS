"use client";
import Image from "next/image";
import React, { memo, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import heroBannerService from "@/appwrite/appwriteHeroBanner";
import imageUploadService from "@/appwrite/imageUploadService";
import Link from "next/link";
import LuxuryButton from "@/app/components/ui/LuxuryButton";
import { IoArrowForward, IoGlobeOutline, IoPersonCircleOutline } from "react-icons/io5";

const FALLBACK_SLIDES = ["/images/heroBanner/building.png"];

const HeroBanner = () => {
  const [heroBanner, setHeroBanner] = useState([]);

  useEffect(() => {
    heroBannerService
      .getHeroBanner()
      .then((hero) => {
        if (hero?.documents?.length) {
          setHeroBanner(
            hero.documents.map(
              (img) => imageUploadService.getPreview(img.image).href
            )
          );
        }
      })
      .catch((error) => {
        console.error("Failed to fetch hero banners:", error);
      });
  }, []);

  const slides = heroBanner.length > 0 ? heroBanner : FALLBACK_SLIDES;

  return (
    <section className="relative w-full overflow-hidden bg-[#10243A]">
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        loop={slides.length > 1}
        slidesPerGroup={1}
        slidesPerView={1}
        autoplay={
          slides.length > 1
            ? {
                delay: 5500,
                disableOnInteraction: false,
              }
            : false
        }
        pagination={{ clickable: true }}
        navigation={slides.length > 1}
        modules={[Autoplay, Navigation, Pagination]}
        className="w-full h-[500px] sm:h-[580px] md:h-[calc(100vh-4.5rem)] lg:h-[calc(100vh-6rem)] max-h-[780px]"
      >
        {slides.map((image, index) => (
          <SwiperSlide key={`${image}-${index}`} className="relative">
            <Image
              alt={`N.K. Bagrodia Global School Campus ${index + 1}`}
              src={image}
              fill
              sizes="100vw"
              className="object-cover"
              priority={index === 0}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(16,36,58,0.88) 0%, rgba(16,36,58,0.68) 52%, rgba(16,36,58,0.35) 100%)",
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Editorial Hero Content Overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center">
        <div className="max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-5 pointer-events-auto">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C8A96B]" />
              <span className="font-nav text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                CBSE Affiliated • Dwarka, New Delhi
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[56px] font-semibold text-white tracking-tight leading-[1.12]">
              An Education of Distinction, Character &amp; Global Vision
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#F7F4EC]/90 max-w-xl leading-relaxed">
              N.K. Bagrodia Global School blends timeless values with progressive
              international pedagogy to nurture articulate, principled, and
              future-ready scholars.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <LuxuryButton href="/admissionEnquiry" variant="primary">
                Admission Enquiry
                <IoArrowForward className="w-4 h-4" />
              </LuxuryButton>
              <LuxuryButton href="/ourVision" variant="secondaryDark">
                Discover Our Vision
              </LuxuryButton>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Royal Navy & Gold Floating Portal Dock */}
      <div className="fixed right-3 sm:right-5 top-24 md:top-32 z-30 flex flex-col gap-2.5">
        <Link
          href="https://momento360.com/e/uc/b4b40370ae534336a5ab12c681f858eb?utm_campaign=embed&utm_source=other&size=medium&display-plan=true"
          target="_blank"
          aria-label="360 Degree Virtual Campus Tour"
          className="group flex items-center justify-end gap-2"
        >
          <span className="hidden sm:inline-block opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-[250ms] px-3 py-1.5 rounded-[8px] font-nav text-xs font-semibold bg-[#10243A] text-white border border-[#C8A96B]/60 shadow-lg whitespace-nowrap">
            360° Campus Tour
          </span>
          <span className="w-11 h-11 rounded-full bg-[#10243A]/95 hover:bg-[#C8A96B] text-[#C8A96B] hover:text-[#10243A] border border-[#C8A96B]/70 shadow-lg flex items-center justify-center transition-all duration-[250ms]">
            <IoGlobeOutline className="w-5 h-5" />
          </span>
        </Link>

        <Link
          href="https://nkbglobal.entab.info"
          target="_blank"
          aria-label="ERP Parent Portal"
          className="group flex items-center justify-end gap-2"
        >
          <span className="hidden sm:inline-block opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-[250ms] px-3 py-1.5 rounded-[8px] font-nav text-xs font-semibold bg-[#10243A] text-white border border-[#C8A96B]/60 shadow-lg whitespace-nowrap">
            ERP Portal
          </span>
          <span className="w-11 h-11 rounded-full bg-[#10243A]/95 hover:bg-[#C8A96B] text-[#C8A96B] hover:text-[#10243A] border border-[#C8A96B]/70 shadow-lg flex items-center justify-center transition-all duration-[250ms]">
            <IoPersonCircleOutline className="w-5 h-5" />
          </span>
        </Link>
      </div>
    </section>
  );
};

export default memo(HeroBanner);
