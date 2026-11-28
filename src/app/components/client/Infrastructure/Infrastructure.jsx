"use client";
import React, { memo, useEffect, useState } from "react";
import Image from "next/image";
import infrastructureService from "@/appwrite/appwriteInfrastructure";
import imageUploadService from "@/appwrite/imageUploadService";
import Link from "next/link";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import { IoArrowForward } from "react-icons/io5";

const FALLBACK_FACILITIES = [
  { title: "SMART CLASSES", image: "/images/life/computing.jpeg", link: "/infrastructure/SMART_CLASSES" },
  { title: "LABS", image: "/images/life/physics.jpeg", link: "/infrastructure/LABS" },
  { title: "LIBRARY", image: "/images/life/mathematics.jpg", link: "/infrastructure/LIBRARY" },
  { title: "LANGUAGE LAB", image: "/images/life/innovation.jpeg", link: "/infrastructure/LANGUAGE_LAB" },
  { title: "SICK BAY", image: "/images/life/art.jpg", link: "/infrastructure/SICK_BAY" },
  { title: "TRANSPORT", image: "/images/heroBanner/building.png", link: "/infrastructure/TRANSPORT" },
];

const Infrastructure = () => {
  const [infrastructure, setInfrastructure] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    infrastructureService
      .getInfrastructure()
      .then((infra) => {
        if (infra?.documents?.length) {
          setInfrastructure(infra.documents.slice(0, 6));
        }
      })
      .catch((error) => {
        console.error("Failed to load infrastructure highlights:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="relative aspect-[16/11] rounded-[12px] overflow-hidden bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.05)]"
          >
            <SkeletonBlock className="w-full h-full rounded-none" />
            <div className="absolute inset-x-0 bottom-0 p-5 space-y-2 bg-gradient-to-t from-[#10243A]/75 to-transparent">
              <SkeletonBlock darkSurface className="h-3 w-24" />
              <SkeletonBlock darkSurface className="h-5 w-44" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  const items =
    infrastructure.length > 0
      ? infrastructure.map((infra) => ({
          key: infra.$id,
          title: infra.title,
          image: imageUploadService.getPreview(infra.thumbnail).href,
          link: `/infrastructure/${infra.title.split(" ").join("_")}`,
        }))
      : FALLBACK_FACILITIES.map((item) => ({
          key: item.title,
          ...item,
        }));

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
      {items.map((item) => (
        <Link
          key={item.key}
          href={item.link}
          data-aos="fade-up"
          className="group relative aspect-[16/11] w-full overflow-hidden rounded-[12px] bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.08)] hover:border-[#C8A96B] transition-all duration-[250ms] hover:-translate-y-1"
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-[50%_28%] transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(16,36,58,0.08) 0%, rgba(16,36,58,0.88) 100%)",
            }}
          />

          <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3 text-left">
            <div>
              <span className="inline-block font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B] mb-1">
                Campus Facility
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-white uppercase tracking-wide">
                {item.title}
              </h3>
            </div>
            <span className="w-9 h-9 rounded-full border border-[#C8A96B]/60 bg-[#10243A]/85 text-[#C8A96B] flex items-center justify-center shrink-0 group-hover:bg-[#C8A96B] group-hover:text-[#10243A] transition-colors duration-[250ms]">
              <IoArrowForward className="w-4 h-4 transition-transform duration-[250ms] group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default memo(Infrastructure);
