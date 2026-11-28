"use client";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import galleryService from "@/appwrite/appwriteGallery";
import imageUploadService from "@/appwrite/imageUploadService";
import {
  ArrowTopRightOnSquareIcon,
  CloudArrowUpIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
  PhotoIcon,
  PlusIcon,
  TrashIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const inputClass =
  "w-full px-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-2";

const Gallery = () => {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [stagedPhotoIds, setStagedPhotoIds] = useState([]);
  const [uploadingCount, setUploadingCount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    defaultValues: { title: "" },
  });

  const loadAlbums = useCallback(async () => {
    setLoading(true);
    setFetchError(false);
    try {
      const data = await galleryService.getPhoto();
      setAlbums([...(data?.documents || [])].reverse());
    } catch (error) {
      console.error("Failed to fetch photo albums:", error);
      setFetchError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAlbums();
  }, [loadAlbums]);

  const totalPhotos = useMemo(
    () =>
      albums.reduce(
        (sum, item) => sum + (Array.isArray(item.link) ? item.link.length : 0),
        0
      ),
    [albums]
  );

  const filteredAlbums = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return albums;
    return albums.filter((item) =>
      (item.title || "").toLowerCase().includes(query)
    );
  }, [albums, searchQuery]);

  const uploadSelectedFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) =>
      f.type.startsWith("image/")
    );
    if (files.length === 0) {
      toast.error("Please choose valid image files", { position: "top-right" });
      return;
    }

    setPhotoError("");
    setUploadingCount((c) => c + files.length);
    try {
      const uploadedResults = await Promise.all(
        files.map(async (file) => {
          try {
            const res = await imageUploadService.uploadFile(file);
            return res?.$id || null;
          } catch (err) {
            console.error("Failed to upload image:", err);
            return null;
          }
        })
      );
      const validIds = uploadedResults.filter(Boolean);
      if (validIds.length > 0) {
        setStagedPhotoIds((prev) => [...prev, ...validIds]);
        toast.success(
          `${validIds.length} ${validIds.length === 1 ? "photo" : "photos"} uploaded`,
          { position: "top-right" }
        );
      }
      if (validIds.length < files.length) {
        toast.error("Some photos failed to upload", { position: "top-right" });
      }
    } finally {
      setUploadingCount((c) => Math.max(0, c - files.length));
    }
  };

  const handleRemoveStagedPhoto = async (fileId) => {
    setStagedPhotoIds((prev) => prev.filter((id) => id !== fileId));
    imageUploadService.deleteFile(fileId).catch(() => {});
  };

  const handleCancelForm = () => {
    if (stagedPhotoIds.length > 0) {
      stagedPhotoIds.forEach((id) => {
        imageUploadService.deleteFile(id).catch(() => {});
      });
    }
    setStagedPhotoIds([]);
    setPhotoError("");
    reset({ title: "" });
    setShowForm(false);
  };

  const onSubmit = async (formData) => {
    if (stagedPhotoIds.length === 0) {
      setPhotoError("Please upload at least one photo for the album");
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await galleryService.createPhoto({
        title: formData.title.trim(),
        link: stagedPhotoIds,
      });
      if (created) {
        setAlbums((prev) => [created, ...prev]);
      }
      toast.success("Photo album published successfully", {
        position: "top-right",
      });
      setStagedPhotoIds([]);
      setPhotoError("");
      reset({ title: "" });
      setShowForm(false);
    } catch (error) {
      console.error("Failed to create photo album:", error);
      toast.error("Failed to publish photo album", { position: "top-right" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (album) => {
    if (!album?.$id) return;
    setDeletingId(album.$id);
    try {
      const ok = await galleryService.deletePhoto(album.$id);
      if (!ok) {
        toast.error("Failed to delete album", { position: "top-right" });
        return;
      }
      if (Array.isArray(album.link)) {
        album.link.forEach((imgId) => {
          imageUploadService.deleteFile(imgId).catch(() => {});
        });
      }
      setAlbums((prev) => prev.filter((item) => item.$id !== album.$id));
      setConfirmDeleteId(null);
      toast.success("Photo album deleted successfully", {
        position: "top-right",
      });
    } catch (error) {
      console.error("Failed to delete photo album:", error);
      toast.error("Failed to delete album", { position: "top-right" });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Campus Media
            </span>
            <div className="flex flex-wrap items-center gap-2.5 mt-0.5">
              <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
                {showForm ? "Create Photo Album" : "Published Photo Albums"}
              </h2>
              {!loading && !showForm && (
                <>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                    <PhotoIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                    <span>
                      {albums.length}{" "}
                      {albums.length === 1 ? "Album" : "Albums"}
                    </span>
                  </span>
                  {totalPhotos > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-medium text-[#687887] dark:text-[#CBD5E1]">
                      {totalPhotos} {totalPhotos === 1 ? "Photo" : "Photos"}
                    </span>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {!showForm && albums.length > 0 && (
              <div className="relative w-full sm:w-64">
                <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search albums..."
                  aria-label="Search photo albums"
                  className="w-full pl-9 pr-8 py-2 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A96A3] hover:text-[#10243A] dark:hover:text-white cursor-pointer"
                  >
                    <XMarkIcon className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

            {!showForm && (
              <Link
                href="/gallery/photo"
                target="_blank"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#CBD5E1] transition-colors shrink-0"
              >
                <span>Public Gallery</span>
                <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
              </Link>
            )}

            <button
              type="button"
              onClick={() => {
                if (showForm) {
                  handleCancelForm();
                } else {
                  setConfirmDeleteId(null);
                  setShowForm(true);
                }
              }}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[8px] font-nav text-xs font-semibold transition-all duration-200 cursor-pointer shrink-0 ${
                showForm
                  ? "bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white hover:border-[#C8A96B]"
                  : "bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] shadow-sm"
              }`}
            >
              {showForm ? (
                <>
                  <XMarkIcon className="w-4 h-4" />
                  <span>Cancel</span>
                </>
              ) : (
                <>
                  <PlusIcon className="w-4 h-4" />
                  <span>Add New Album</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Create Form or Albums Grid */}
        {showForm ? (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 max-w-3xl"
          >
            <div>
              <label htmlFor="title" className={labelClass}>
                Album Title
              </label>
              <input
                id="title"
                type="text"
                placeholder="e.g. Annual Sports Day 2026"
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

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B]">
                  Album Photos
                </span>
                <span className="font-nav text-xs text-[#687887] dark:text-[#94A3B8]">
                  {uploadingCount > 0
                    ? `Uploading ${uploadingCount}...`
                    : `${stagedPhotoIds.length} ${
                        stagedPhotoIds.length === 1 ? "photo" : "photos"
                      } ready`}
                </span>
              </div>

              <label
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  uploadSelectedFiles(e.dataTransfer.files);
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
                      Drop photos here, or click to select multiple
                    </p>
                    <p className="text-xs text-[#687887] dark:text-[#94A3B8] mt-0.5">
                      Supports PNG, JPG, and WEBP · First image is used as the
                      album cover
                    </p>
                  </div>
                </div>

                <span className="shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/50 font-nav text-xs font-semibold shadow-sm">
                  {uploadingCount > 0 ? "Uploading..." : "Add Photos"}
                </span>

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={uploadingCount > 0}
                  className="sr-only"
                  onChange={(e) => {
                    uploadSelectedFiles(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>

              {photoError && (
                <p className="text-rose-600 dark:text-rose-400 text-xs font-medium">
                  {photoError}
                </p>
              )}

              {stagedPhotoIds.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 pt-2">
                  {stagedPhotoIds.map((fileId, idx) => (
                    <div
                      key={fileId}
                      className="relative aspect-[4/3] rounded-[8px] overflow-hidden border border-[#E5E0D5] dark:border-[#1E354D] bg-[#F7F4EC] dark:bg-[#0B1C2B]"
                    >
                      <Image
                        fill
                        sizes="180px"
                        src={imageUploadService.getPreview(fileId).href}
                        alt={`Staged photo ${idx + 1}`}
                        className="object-cover"
                      />
                      {idx === 0 && (
                        <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-full bg-[#10243A]/85 text-[#C8A96B] border border-[#C8A96B]/50 font-nav text-[10px] font-semibold">
                          Cover
                        </span>
                      )}
                      <button
                        type="button"
                        aria-label="Remove uploaded photo"
                        onClick={() => handleRemoveStagedPhoto(fileId)}
                        className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#10243A]/85 hover:bg-rose-600 text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <XMarkIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={isSubmitting || uploadingCount > 0}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/60 hover:opacity-90 font-nav text-xs sm:text-sm font-semibold transition-opacity disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? "Publishing..." : "Publish Album"}
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleCancelForm}
                className="px-4 py-2.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-xs font-nav font-semibold text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] overflow-hidden"
              >
                <SkeletonBlock className="aspect-[4/3] w-full rounded-none" />
                <div className="p-4 space-y-2">
                  <SkeletonBlock className="h-5 w-2/3" />
                </div>
                <div className="px-4 py-2.5 border-t border-[#E5E0D5] dark:border-[#1E354D] flex justify-between">
                  <SkeletonBlock className="h-7 w-28 rounded-[7px]" />
                  <SkeletonBlock className="h-7 w-20 rounded-[7px]" />
                </div>
              </div>
            ))}
          </div>
        ) : fetchError ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <PhotoIcon className="w-8 h-8 text-[#C8A96B] mx-auto" />
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                Unable to Load Photo Albums
              </h3>
              <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                There was a network issue loading the campus photo gallery.
              </p>
            </div>
            <button
              type="button"
              onClick={loadAlbums}
              className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] border border-[#C8A96B]/50 hover:bg-[#C8A96B] hover:text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : albums.length === 0 ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <div className="mx-auto w-11 h-11 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#C8A96B]">
              <PhotoIcon className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                No Photo Albums Published Yet
              </h3>
              <p className="text-sm text-[#687887] dark:text-[#94A3B8] max-w-md mx-auto">
                Create an event album and upload photos to showcase campus life
                on the public Photo Gallery.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
            >
              <PlusIcon className="w-4 h-4" />
              <span>Create First Album</span>
            </button>
          </div>
        ) : filteredAlbums.length === 0 ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-8 text-center space-y-3">
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              No photo albums match &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="px-4 py-1.5 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredAlbums.map((album) => {
              const coverId = Array.isArray(album.link) ? album.link[0] : null;
              const photoCount = Array.isArray(album.link)
                ? album.link.length
                : 0;
              const isConfirming = confirmDeleteId === album.$id;
              const isDeleting = deletingId === album.$id;

              return (
                <article
                  key={album.$id}
                  className="group rounded-[12px] overflow-hidden bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] shadow-[0_4px_16px_rgba(16,36,58,0.04)] hover:shadow-[0_10px_26px_rgba(16,36,58,0.09)] transition-all duration-200 flex flex-col"
                >
                  <Link
                    href={`/admin/dashboard/gallery/${album.$id}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#10243A] border-b border-[#E5E0D5] dark:border-[#1E354D] block"
                  >
                    {coverId ? (
                      <Image
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        src={imageUploadService.getPreview(coverId).href}
                        alt={album.title || "Photo album cover"}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#C8A96B]/70">
                        <PhotoIcon className="w-10 h-10" />
                      </div>
                    )}

                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#10243A]/85 border border-[#C8A96B]/50 font-nav text-[11px] font-semibold text-[#C8A96B] backdrop-blur-sm">
                      {photoCount} {photoCount === 1 ? "Photo" : "Photos"}
                    </span>
                  </Link>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                    <div className="space-y-2">
                      <div className="w-7 h-[2px] bg-[#C8A96B]" />
                      <Link
                        href={`/admin/dashboard/gallery/${album.$id}`}
                        className="block font-serif text-lg font-bold text-[#10243A] dark:text-white hover:text-[#B59454] dark:hover:text-[#C8A96B] transition-colors leading-snug line-clamp-2"
                      >
                        {album.title}
                      </Link>
                    </div>
                  </div>

                  <div className="px-4 py-2.5 border-t border-[#E5E0D5] dark:border-[#1E354D] bg-white/80 dark:bg-[#10243A]/80 flex items-center justify-between gap-2">
                    {isConfirming ? (
                      <div className="w-full flex items-center justify-between gap-2">
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => handleDelete(album)}
                          className="flex-1 inline-flex items-center justify-center px-3 py-1.5 rounded-[7px] bg-rose-600 hover:bg-rose-700 text-white font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                        >
                          {isDeleting ? "Deleting..." : "Confirm Delete"}
                        </button>
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 py-1.5 rounded-[7px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white font-nav text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <>
                        <Link
                          href={`/admin/dashboard/gallery/${album.$id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B] transition-colors"
                        >
                          <PencilSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                          <span>Manage Photos</span>
                        </Link>

                        <button
                          type="button"
                          disabled={isDeleting}
                          aria-label={`Delete ${album.title}`}
                          onClick={() => setConfirmDeleteId(album.$id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[7px] bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white hover:border-rose-600 font-nav text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <TrashIcon className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default Gallery;
