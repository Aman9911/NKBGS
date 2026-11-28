"use client";
import Card from "@/app/components/Card";
import ImageUpload from "@/app/components/inputs/ImageUpload";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import heroBannerService from "@/appwrite/appwriteHeroBanner";
import imageUploadService from "@/appwrite/imageUploadService";
import {
  ArrowTopRightOnSquareIcon,
  PhotoIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

const HeroBannerPage = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadResetKey, setUploadResetKey] = useState(0);

  const loadBanners = useCallback(async () => {
    setLoading(true);
    setFetchError(false);
    try {
      const data = await heroBannerService.getHeroBanner();
      setBanners(data?.documents || []);
    } catch (error) {
      console.error("Failed to fetch hero banners:", error);
      setFetchError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBanners();
  }, [loadBanners]);

  const handleFileChange = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      const image = await imageUploadService.uploadFile(file);
      if (image) {
        const created = await heroBannerService.createHeroBanner(image.$id);
        if (created) {
          setBanners((prev) => [...prev, created]);
        }
        setUploadResetKey((k) => k + 1);
        toast.success("Hero banner uploaded successfully", {
          position: "top-right",
        });
      }
    } catch (error) {
      console.error("Failed to upload hero banner:", error);
      toast.error("Failed to upload banner", { position: "top-right" });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (banner) => {
    if (!banner?.$id) return;
    try {
      const ok = await heroBannerService.deleteHeroBanner(banner.$id);
      if (!ok) {
        toast.error("Failed to delete banner", { position: "top-right" });
        return;
      }
      if (banner.image) {
        imageUploadService.deleteFile(banner.image).catch(() => {});
      }
      setBanners((prev) => prev.filter((item) => item.$id !== banner.$id));
      toast.success("Hero banner deleted successfully", {
        position: "top-right",
      });
    } catch (error) {
      console.error("Failed to delete hero banner:", error);
      toast.error("Failed to delete banner", { position: "top-right" });
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Card */}
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Homepage Showcase
            </span>
            <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white mt-0.5">
              Upload Hero Banner Slide
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            {uploading && (
              <span className="px-3 py-1 rounded-full bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold">
                Uploading...
              </span>
            )}
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#CBD5E1] transition-colors"
            >
              <span>Public Homepage</span>
              <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
            </Link>
          </div>
        </div>

        <ImageUpload
          onChange={handleFileChange}
          accept="image/*"
          disabled={uploading}
          resetKey={uploadResetKey}
        />
      </section>

      {/* Active Banners Gallery */}
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Active Carousel
            </span>
            <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white mt-0.5">
              Published Hero Banners
            </h2>
          </div>
          {!loading && !fetchError && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
              <PhotoIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
              <span>
                {banners.length}{" "}
                {banners.length === 1 ? "Banner" : "Banners"}
              </span>
            </span>
          )}
        </div>

        {loading ? (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="rounded-[12px] overflow-hidden border border-[#E5E0D5] dark:border-[#1E354D] bg-white dark:bg-[#10243A]"
              >
                <SkeletonBlock className="h-56 w-full rounded-none" />
                <div className="p-3.5 flex items-center justify-between gap-3">
                  <SkeletonBlock className="h-3.5 w-2/3" />
                  <SkeletonBlock className="h-7 w-20 rounded-[7px]" />
                </div>
              </div>
            ))}
          </div>
        ) : fetchError ? (
          <div className="mt-6 rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <PhotoIcon className="w-8 h-8 text-[#C8A96B] mx-auto" />
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                Unable to Load Hero Banners
              </h3>
              <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                There was a network issue loading homepage banner slides.
              </p>
            </div>
            <button
              type="button"
              onClick={loadBanners}
              className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] border border-[#C8A96B]/50 hover:bg-[#C8A96B] hover:text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : (
          <Card modals={banners} handleDelete={handleDelete} />
        )}
      </section>
    </div>
  );
};

export default HeroBannerPage;
