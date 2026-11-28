"use client";
import PhotoModal from "@/app/components/client/modals/PhotoModal";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import galleryService from "@/appwrite/appwriteGallery";
import imageUploadService from "@/appwrite/imageUploadService";
import {
  ArrowRightIcon,
  MagnifyingGlassIcon,
  PhotoIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";

const Photo = () => {
  const [toggle, setToggle] = useState(false);
  const [clickData, setClickData] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let active = true;
    galleryService
      .getPhoto()
      .then((res) => {
        if (active && res?.documents) {
          setPhotos([...res.documents].reverse());
        }
      })
      .catch((error) => {
        console.error("Failed to fetch gallery photos:", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleClick = (data) => {
    setClickData(data);
    setToggle(true);
  };

  const filteredPhotos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return photos;
    return photos.filter((item) =>
      (item.title || "").toLowerCase().includes(query)
    );
  }, [photos, searchQuery]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
          <SkeletonBlock className="h-8 w-36 rounded-full" />
          <SkeletonBlock className="h-9 w-full sm:w-64 rounded-[8px]" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="relative aspect-[4/3] rounded-[12px] overflow-hidden bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.05)]"
            >
              <SkeletonBlock className="w-full h-full rounded-none" />
              <div className="absolute inset-x-0 bottom-0 p-5 space-y-2 bg-gradient-to-t from-[#10243A]/75 to-transparent">
                <div className="w-7 h-[2px] bg-[#C8A96B]/70" />
                <SkeletonBlock darkSurface className="h-5 w-44" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (photos.length === 0) {
    return (
      <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-12 text-center space-y-2">
        <PhotoIcon className="w-9 h-9 text-[#C8A96B] mx-auto" />
        <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
          No photo albums published yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <PhotoModal toggle={toggle} setToggle={setToggle} clickData={clickData} />

      {/* Album Utility Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
        <span className="self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs font-semibold inline-flex items-center gap-1.5 border border-[#C8A96B]/40">
          <PhotoIcon className="w-3.5 h-3.5" />
          <span>
            {photos.length} {photos.length === 1 ? "Photo Album" : "Photo Albums"}
          </span>
        </span>

        <div className="relative w-full sm:w-64">
          <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search albums..."
            aria-label="Search photo albums"
            className="w-full pl-9 pr-4 py-1.5 rounded-[8px] text-sm bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
          />
        </div>
      </div>

      {filteredPhotos.length === 0 ? (
        <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
          <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
            No photo albums match &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((item, index) => {
            const coverId = item.link?.[0];
            const photoCount = item.link?.length || 0;

            return (
              <button
                key={item.$id || index}
                type="button"
                onClick={() => handleClick(item)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] hover:shadow-[0_14px_32px_rgba(16,36,58,0.14)] hover:border-[#C8A96B] hover:-translate-y-1 transition-all duration-[250ms] text-left cursor-pointer"
              >
                {coverId && (
                  <Image
                    src={imageUploadService.getPreview(coverId).href}
                    alt={item.title || "Gallery photo"}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(16,36,58,0.08) 0%, rgba(16,36,58,0.9) 100%)",
                  }}
                />

                {photoCount > 0 && (
                  <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-[#10243A]/85 border border-[#C8A96B]/50 font-nav text-[11px] font-semibold text-[#C8A96B] backdrop-blur-sm">
                    {photoCount} {photoCount === 1 ? "Photo" : "Photos"}
                  </span>
                )}

                <div className="absolute inset-x-0 bottom-0 p-5 space-y-2">
                  <div className="w-7 h-[2px] bg-[#C8A96B]" />
                  <h3 className="font-serif text-lg font-semibold text-white uppercase tracking-wide line-clamp-2 leading-snug">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1.5 font-nav text-[11px] font-semibold uppercase tracking-wider text-[#C8A96B] opacity-90 group-hover:opacity-100">
                    <span>Open Album</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Photo;
