"use client";
import Card from "@/app/components/Card";
import ImageUpload from "@/app/components/inputs/ImageUpload";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import appwriteService from "@/appwrite/config";
import imageUploadService from "@/appwrite/imageUploadService";
import { PhotoIcon } from "@heroicons/react/24/outline";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const Modal = () => {
  const [modals, setModals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      const image = await imageUploadService.uploadFile(file);
      if (image) {
        const data = await appwriteService.createModal(image.$id);
        setModals((prev) => [...prev, data]);
        toast.success("Image uploaded successfully", { position: "top-right" });
      }
    } catch (error) {
      console.error("Failed to upload modal image:", error);
      toast.error("Failed to upload image", { position: "top-right" });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = (modal) => {
    if (modal) {
      appwriteService.deleteModal(modal.$id);
      imageUploadService.deleteFile(modal.image);
      setModals((prev) => prev.filter((mod) => mod !== modal));
      toast.success("Image deleted successfully", { position: "top-right" });
    }
  };

  useEffect(() => {
    let active = true;
    appwriteService
      .getModal()
      .then((modal) => {
        if (active && modal?.documents) {
          setModals(modal.documents);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Upload Card */}
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Homepage Announcement
            </span>
            <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white mt-0.5">
              Upload Popup Modal Poster
            </h2>
          </div>
          {uploading && (
            <span className="px-3 py-1 rounded-full bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold">
              Uploading...
            </span>
          )}
        </div>

        <ImageUpload onChange={handleFileChange} />
      </section>

      {/* Media Gallery Section */}
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Active Banners
            </span>
            <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white mt-0.5">
              Published Modal Slides
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
            <PhotoIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
            <span>
              {modals.length} {modals.length === 1 ? "Slide" : "Slides"}
            </span>
          </span>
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
        ) : (
          <Card modals={modals} handleDelete={handleDelete} />
        )}
      </section>
    </div>
  );
};

export default Modal;
