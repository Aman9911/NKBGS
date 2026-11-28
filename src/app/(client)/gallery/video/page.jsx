"use client";
import galleryVideoService from "@/appwrite/appwriteGalleryVideo";
import { SkeletonBlock, SkeletonMediaCard } from "@/app/components/ui/Skeleton";
import {
  MagnifyingGlassIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/outline";
import React, { useEffect, useMemo, useState } from "react";

const Video = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let active = true;
    galleryVideoService
      .getVideo()
      .then((video) => {
        if (active && video?.documents) {
          setVideos([...video.documents].reverse());
        }
      })
      .catch((error) => {
        console.error("Failed to fetch gallery videos:", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredVideos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return videos;
    return videos.filter((item) =>
      (item.title || "").toLowerCase().includes(query)
    );
  }, [videos, searchQuery]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
          <SkeletonBlock className="h-8 w-36 rounded-full" />
          <SkeletonBlock className="h-9 w-full sm:w-64 rounded-[8px]" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <SkeletonMediaCard key={index} aspectClass="aspect-video" />
          ))}
        </div>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-12 text-center space-y-2">
        <VideoCameraIcon className="w-9 h-9 text-[#C8A96B] mx-auto" />
        <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
          No videos published yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Video Utility Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
        <span className="self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs font-semibold inline-flex items-center gap-1.5 border border-[#C8A96B]/40">
          <VideoCameraIcon className="w-3.5 h-3.5" />
          <span>
            {videos.length} {videos.length === 1 ? "Video" : "Videos"}
          </span>
        </span>

        <div className="relative w-full sm:w-64">
          <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search videos..."
            aria-label="Search videos"
            className="w-full pl-9 pr-4 py-1.5 rounded-[8px] text-sm bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
          />
        </div>
      </div>

      {filteredVideos.length === 0 ? (
        <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
          <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
            No videos match &ldquo;{searchQuery}&rdquo;.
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
          {filteredVideos.map((item) => (
            <div
              key={item.$id}
              className="rounded-[12px] overflow-hidden bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] hover:shadow-[0_12px_28px_rgba(16,36,58,0.12)] hover:border-[#C8A96B] transition-all duration-[250ms] flex flex-col"
            >
              <iframe
                loading="lazy"
                src={`https://www.youtube.com/embed/${item.videoLink}`}
                title={item.title || "Campus Video"}
                className="w-full aspect-video bg-[#10243A]"
                allowFullScreen
              />
              <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="w-7 h-[2px] bg-[#C8A96B] mb-2" />
                  <h3 className="font-serif text-base font-bold text-[#10243A] dark:text-white line-clamp-2 leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Video;
