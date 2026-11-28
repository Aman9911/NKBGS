"use client";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import galleryService from "@/appwrite/appwriteGallery";
import imageUploadService from "@/appwrite/imageUploadService";
import {
  ArrowLeftIcon,
  CloudArrowUpIcon,
  PhotoIcon,
  StarIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const inputClass =
  "w-full px-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-2";

const GalleryId = ({ params }) => {
  const id = params.galleryId;
  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [savingTitle, setSavingTitle] = useState(false);
  const [uploadingCount, setUploadingCount] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [confirmDeleteFileId, setConfirmDeleteFileId] = useState(null);
  const [deletingFileId, setDeletingFileId] = useState(null);
  const [updatingCoverId, setUpdatingCoverId] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({ mode: "onBlur" });

  useEffect(() => {
    let active = true;
    galleryService
      .getPhotoById(id)
      .then((data) => {
        if (!active) return;
        if (data) {
          setAlbum(data);
          setValue("title", data.title || "");
        } else {
          setNotFound(true);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch photo album:", error);
        if (active) {
          setNotFound(true);
          toast.error("Unable to load photo album", { position: "top-right" });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, setValue]);

  const handleSaveTitle = async (formData) => {
    if (!album) return;
    const nextTitle = formData.title.trim();
    setSavingTitle(true);
    try {
      const updated = await galleryService.updatePhoto(id, {
        title: nextTitle,
        link: album.link || [],
      });
      setAlbum((prev) =>
        updated ? updated : { ...prev, title: nextTitle }
      );
      toast.success("Album title updated", { position: "top-right" });
    } catch (error) {
      console.error("Failed to update album title:", error);
      toast.error("Failed to update album title", { position: "top-right" });
    } finally {
      setSavingTitle(false);
    }
  };

  const handleAddPhotos = async (fileList) => {
    if (!album) return;
    const files = Array.from(fileList || []).filter((f) =>
      f.type.startsWith("image/")
    );
    if (files.length === 0) {
      toast.error("Please choose valid image files", { position: "top-right" });
      return;
    }

    setUploadingCount((c) => c + files.length);
    try {
      const uploaded = await Promise.all(
        files.map(async (file) => {
          try {
            const res = await imageUploadService.uploadFile(file);
            return res?.$id || null;
          } catch (err) {
            console.error("Failed to upload photo:", err);
            return null;
          }
        })
      );
      const validIds = uploaded.filter(Boolean);
      if (validIds.length === 0) {
        toast.error("Failed to upload photos", { position: "top-right" });
        return;
      }

      const nextLinks = [...(album.link || []), ...validIds];
      const updated = await galleryService.updatePhoto(id, {
        title: album.title,
        link: nextLinks,
      });
      setAlbum((prev) => (updated ? updated : { ...prev, link: nextLinks }));
      toast.success(
        `${validIds.length} ${validIds.length === 1 ? "photo" : "photos"} added to album`,
        { position: "top-right" }
      );
    } catch (error) {
      console.error("Failed to save uploaded photos:", error);
      toast.error("Failed to add photos to album", { position: "top-right" });
    } finally {
      setUploadingCount((c) => Math.max(0, c - files.length));
    }
  };

  const handleSetCover = async (fileId) => {
    if (!album || !Array.isArray(album.link)) return;
    const reordered = [
      fileId,
      ...album.link.filter((item) => item !== fileId),
    ];
    setUpdatingCoverId(fileId);
    try {
      const updated = await galleryService.updatePhoto(id, {
        title: album.title,
        link: reordered,
      });
      setAlbum((prev) => (updated ? updated : { ...prev, link: reordered }));
      toast.success("Cover photo updated", { position: "top-right" });
    } catch (error) {
      console.error("Failed to update cover photo:", error);
      toast.error("Failed to update cover photo", { position: "top-right" });
    } finally {
      setUpdatingCoverId(null);
    }
  };

  const handleDeletePhoto = async (fileId) => {
    if (!album || !fileId) return;
    const nextLinks = (album.link || []).filter((item) => item !== fileId);
    setDeletingFileId(fileId);
    try {
      const updated = await galleryService.updatePhoto(id, {
        title: album.title,
        link: nextLinks,
      });
      imageUploadService.deleteFile(fileId).catch(() => {});
      setAlbum((prev) => (updated ? updated : { ...prev, link: nextLinks }));
      setConfirmDeleteFileId(null);
      toast.success("Photo removed from album", { position: "top-right" });
    } catch (error) {
      console.error("Failed to remove photo:", error);
      toast.error("Failed to remove photo", { position: "top-right" });
    } finally {
      setDeletingFileId(null);
    }
  };

  const photos = Array.isArray(album?.link) ? album.link : [];

  return (
    <div className="space-y-6">
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Photo Album Editor
            </span>
            <div className="flex flex-wrap items-center gap-2.5 mt-0.5">
              <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
                {album?.title || "Manage Album"}
              </h2>
              {!loading && album && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                  <PhotoIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                  <span>
                    {photos.length} {photos.length === 1 ? "Photo" : "Photos"}
                  </span>
                </span>
              )}
            </div>
          </div>

          <Link
            href="/admin/dashboard/gallery"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#CBD5E1] transition-colors self-start sm:self-auto"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
            <span>Back to Albums</span>
          </Link>
        </div>

        {loading ? (
          <div className="space-y-6">
            <SkeletonBlock className="h-11 w-full max-w-lg rounded-[8px]" />
            <SkeletonBlock className="h-24 w-full rounded-[12px]" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <SkeletonBlock
                  key={idx}
                  className="aspect-[4/3] w-full rounded-[10px]"
                />
              ))}
            </div>
          </div>
        ) : notFound ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              This photo album could not be found.
            </p>
            <Link
              href="/admin/dashboard/gallery"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold"
            >
              Return to Photo Gallery
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Album Title Form */}
            <form
              onSubmit={handleSubmit(handleSaveTitle)}
              className="flex flex-col sm:flex-row sm:items-end gap-3 max-w-xl"
            >
              <div className="flex-1">
                <label htmlFor="title" className={labelClass}>
                  Album Title
                </label>
                <input
                  id="title"
                  type="text"
                  {...register("title", {
                    required: "Album title is required",
                    validate: (v) =>
                      v.trim().length > 0 || "Album title cannot be blank",
                  })}
                  className={inputClass}
                />
                {errors.title && (
                  <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                    {errors.title.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={savingTitle}
                className="px-5 py-2.5 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/60 hover:opacity-90 font-nav text-xs font-semibold transition-opacity disabled:opacity-60 cursor-pointer shrink-0"
              >
                {savingTitle ? "Saving..." : "Save Title"}
              </button>
            </form>

            {/* Multi-file Upload Zone */}
            <label
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleAddPhotos(e.dataTransfer.files);
              }}
              className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[12px] border-2 border-dashed p-5 transition-all duration-200 cursor-pointer ${
                isDragging
                  ? "border-[#C8A96B] bg-[#C8A96B]/10"
                  : "border-[#C8A96B]/55 bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] hover:border-[#C8A96B]"
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-11 h-11 rounded-[10px] bg-[#10243A] border border-[#C8A96B]/50 text-[#C8A96B] flex items-center justify-center shrink-0">
                  <CloudArrowUpIcon className="w-6 h-6" />
                </span>
                <div className="min-w-0">
                  <p className="font-nav text-sm font-semibold text-[#10243A] dark:text-white">
                    Add more photos to this album
                  </p>
                  <p className="text-xs text-[#687887] dark:text-[#94A3B8] mt-0.5">
                    Drop multiple PNG, JPG, or WEBP files to append immediately
                  </p>
                </div>
              </div>

              <span className="shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-[8px] bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] font-nav text-xs font-semibold shadow-sm">
                {uploadingCount > 0
                  ? `Uploading ${uploadingCount}...`
                  : "Upload Photos"}
              </span>

              <input
                type="file"
                accept="image/*"
                multiple
                disabled={uploadingCount > 0}
                className="sr-only"
                onChange={(e) => {
                  handleAddPhotos(e.target.files);
                  e.target.value = "";
                }}
              />
            </label>

            {/* Photos Grid */}
            {photos.length === 0 ? (
              <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-2">
                <PhotoIcon className="w-8 h-8 text-[#C8A96B] mx-auto" />
                <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                  This album has no photos yet. Upload images above to add them.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {photos.map((fileId, index) => {
                  const isCover = index === 0;
                  const isConfirming = confirmDeleteFileId === fileId;
                  const isDeleting = deletingFileId === fileId;
                  const isSettingCover = updatingCoverId === fileId;

                  return (
                    <div
                      key={`${fileId}-${index}`}
                      className="rounded-[10px] overflow-hidden bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] transition-colors flex flex-col"
                    >
                      <div className="relative aspect-[4/3] w-full bg-[#10243A]">
                        <Image
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          src={imageUploadService.getPreview(fileId).href}
                          alt={`${album.title || "Album"} photo ${index + 1}`}
                          className="object-cover"
                        />
                        {isCover && (
                          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#10243A]/90 border border-[#C8A96B]/60 font-nav text-[10px] font-semibold uppercase tracking-wider text-[#C8A96B]">
                            <StarIcon className="w-3 h-3" />
                            <span>Cover</span>
                          </span>
                        )}
                      </div>

                      <div className="px-3 py-2.5 border-t border-[#E5E0D5] dark:border-[#1E354D] bg-white/80 dark:bg-[#10243A]/80 flex items-center justify-between gap-2">
                        {isConfirming ? (
                          <div className="w-full flex items-center justify-between gap-2">
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => handleDeletePhoto(fileId)}
                              className="flex-1 px-3 py-1.5 rounded-[7px] bg-rose-600 hover:bg-rose-700 text-white font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                            >
                              {isDeleting ? "Removing..." : "Confirm"}
                            </button>
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => setConfirmDeleteFileId(null)}
                              className="px-2.5 py-1.5 rounded-[7px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#687887] dark:text-[#CBD5E1] font-nav text-xs font-semibold cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <>
                            {isCover ? (
                              <span className="font-nav text-[11px] font-semibold text-[#B59454] dark:text-[#C8A96B]">
                                Album Cover
                              </span>
                            ) : (
                              <button
                                type="button"
                                disabled={isSettingCover || isDeleting}
                                onClick={() => handleSetCover(fileId)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[7px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-[11px] font-semibold text-[#10243A] dark:text-[#CBD5E1] transition-colors disabled:opacity-60 cursor-pointer"
                              >
                                <StarIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                                <span>
                                  {isSettingCover ? "Updating..." : "Set Cover"}
                                </span>
                              </button>
                            )}

                            <button
                              type="button"
                              disabled={isDeleting}
                              aria-label="Remove photo"
                              onClick={() => setConfirmDeleteFileId(fileId)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[7px] bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white hover:border-rose-600 font-nav text-xs font-semibold transition-colors cursor-pointer"
                            >
                              <TrashIcon className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default GalleryId;
