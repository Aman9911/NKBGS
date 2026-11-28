"use client";
import Card from "@/app/components/Card";
import ImageUpload from "@/app/components/inputs/ImageUpload";
import imageUploadService from "@/appwrite/imageUploadService";
import dynamic from "next/dynamic";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";

const Editor = dynamic(() => import("@/app/components/Editor"), { ssr: false });

const inputClass =
  "w-full px-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-2";

const Infra = ({ infrastructure, onSubmit, isDisabled }) => {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm({ mode: "onBlur" });

  const [modals, setModals] = useState([]);
  const [thumbnails, setThumbnails] = useState([]);
  const [editorContent, setEditorContent] = useState("");
  const [selectedThumbnailPreview, setSelectedThumbnailPreview] =
    useState(null);

  const watchedThumbnail = watch("thumbnail");

  useEffect(() => {
    if (infrastructure) {
      setValue("title", infrastructure.title || "");
      setValue("thumbnail", infrastructure.thumbnail);
      setThumbnails(
        infrastructure.thumbnail ? [infrastructure.thumbnail] : []
      );
      setValue("editorContent", infrastructure.editorContent || "");
      setEditorContent(infrastructure.editorContent || "");
    }
  }, [infrastructure, setValue]);

  useEffect(() => {
    if (!(watchedThumbnail instanceof File)) {
      setSelectedThumbnailPreview(null);
      return undefined;
    }
    const url = URL.createObjectURL(watchedThumbnail);
    setSelectedThumbnailPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [watchedThumbnail]);

  const handleFileChange = async (file) => {
    if (!file) return;
    try {
      const image = await imageUploadService.uploadFile(file);
      if (image) {
        setModals((prev) => [...prev, image]);
        toast.success("Image uploaded — copy URL to insert in editor", {
          position: "top-right",
        });
      }
    } catch (error) {
      console.error("Failed to upload editor image:", error);
      toast.error("Failed to upload image", { position: "top-right" });
    }
  };

  const handleDelete = (modal) => {
    if (!modal) return;
    const fileId = modal.image || modal.$id || modal;
    imageUploadService.deleteFile(fileId).catch(() => {});
    setModals((prev) => prev.filter((mod) => mod !== modal));
    toast.success("Image deleted successfully", { position: "top-right" });
  };

  const handleThumbnailDelete = (modal) => {
    if (!modal) return;
    const fileId = modal.image || modal.$id || modal;
    imageUploadService.deleteFile(fileId).catch(() => {});
    setThumbnails((prev) => prev.filter((mod) => mod !== modal));
    setValue("thumbnail", null);
    toast.success("Thumbnail deleted successfully", {
      position: "top-right",
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label htmlFor="title" className={labelClass}>
          Title
        </label>
        <input
          id="title"
          type="text"
          placeholder="Enter title..."
          {...register("title", {
            required: "Title is required",
            validate: (v) => v.trim().length > 0 || "Title cannot be blank",
          })}
          className={inputClass}
        />
        {errors.title && (
          <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
            {errors.title.message}
          </p>
        )}
      </div>

      {/* Cover Thumbnail */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B]">
            Cover Thumbnail
          </span>
          {infrastructure?.thumbnail && !selectedThumbnailPreview && (
            <span className="font-nav text-[11px] text-[#687887] dark:text-[#94A3B8]">
              Current cover kept if unchanged
            </span>
          )}
        </div>

        <Controller
          name="thumbnail"
          control={control}
          defaultValue={thumbnails}
          render={({ field: { onChange } }) => (
            <ImageUpload
              onChange={onChange}
              value={infrastructure?.thumbnail}
              accept="image/*"
            />
          )}
        />

        {selectedThumbnailPreview && (
          <div className="rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-3 max-w-xs space-y-2">
            <span className="block font-nav text-[11px] font-semibold uppercase tracking-wider text-[#C8A96B]">
              Selected Cover Preview
            </span>
            <div className="relative aspect-[4/3] w-full rounded-[8px] overflow-hidden bg-white dark:bg-[#10243A]">
              <Image
                fill
                sizes="320px"
                src={selectedThumbnailPreview}
                alt="Selected cover preview"
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
        )}

        {thumbnails.length > 0 && !selectedThumbnailPreview && (
          <Card modals={thumbnails} handleDelete={handleThumbnailDelete} />
        )}
      </div>

      {/* Editor Inline Media Uploader */}
      <div className="rounded-[10px] bg-[#F7F4EC]/60 dark:bg-[#0B1C2B]/60 border border-[#E5E0D5] dark:border-[#1E354D] p-4 space-y-3">
        <div>
          <span className="block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B]">
            Inline Article Images (Optional)
          </span>
          <p className="text-xs text-[#687887] dark:text-[#94A3B8] mt-0.5">
            Upload images here and click Copy URL to embed them inside the rich
            text editor below.
          </p>
        </div>

        <ImageUpload onChange={handleFileChange} accept="image/*" />

        {modals.length > 0 && (
          <Card modals={modals} handleDelete={handleDelete} />
        )}
      </div>

      {/* Rich Text Content */}
      <div className="space-y-2">
        <span className={labelClass}>Story / Description</span>
        <div className="rounded-[10px] overflow-hidden border border-[#E5E0D5] dark:border-[#1E354D] bg-white">
          <Controller
            name="editorContent"
            control={control}
            defaultValue={editorContent}
            render={({ field: { onChange } }) => (
              <Editor
                placeholder=""
                onChange={onChange}
                content={editorContent}
              />
            )}
          />
        </div>
      </div>

      <div className="pt-2 flex items-center gap-3">
        <button
          type="submit"
          disabled={isDisabled}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/60 hover:opacity-90 font-nav text-xs sm:text-sm font-semibold transition-opacity disabled:opacity-60 cursor-pointer"
        >
          {isDisabled
            ? "Saving..."
            : infrastructure
              ? "Save Changes"
              : "Publish"}
        </button>
      </div>
    </form>
  );
};

export default Infra;
