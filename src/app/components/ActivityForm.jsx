"use client";
import ImageUpload from "@/app/components/inputs/ImageUpload";
import SportsTable from "@/app/components/SportsTable";
import imageUploadService from "@/appwrite/imageUploadService";
import { PhotoIcon, PlusIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

const inputClass =
  "w-full px-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-2";

const ActivityForm = ({
  onSubmit,
  info = [],
  setInfo,
  record,
  isDisabled = false,
  onCancel,
  ModalComponent,
  nameField = "clubName",
  nameLabel = "Club Name",
  namePlaceholder = "Enter name...",
  previewLabel = "Live Preview",
  countSingular = "Event",
  countPlural = "Events",
  sectionTitle = "Events & Highlights",
  sectionSubtitle = "Attach dated activities and PDF reports shown on the detail page.",
  addButtonLabel = "Add Event",
  emptyHint = 'No events added yet. Click "Add Event" to attach a PDF report.',
  publishLabel = "Publish",
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPreview, setSelectedPreview] = useState(null);
  const [imageError, setImageError] = useState("");
  const isEditing = Boolean(record?.$id);

  const {
    register,
    formState: { errors },
    handleSubmit,
    control,
    setValue,
    watch,
  } = useForm({
    mode: "onBlur",
    defaultValues: {
      [nameField]: record?.[nameField] || "",
      image: record?.image || undefined,
    },
  });

  useEffect(() => {
    if (record?.$id) {
      setValue(nameField, record[nameField] || "");
      setValue("image", record.image);
    }
  }, [record, nameField, setValue]);

  const watchedName = watch(nameField);
  const watchedImage = watch("image");

  useEffect(() => {
    if (!(watchedImage instanceof File)) {
      setSelectedPreview(null);
      return undefined;
    }
    const url = URL.createObjectURL(watchedImage);
    setSelectedPreview(url);
    setImageError("");
    return () => URL.revokeObjectURL(url);
  }, [watchedImage]);

  const existingPreview = record?.image
    ? imageUploadService.getPreview(record.image).href
    : null;
  const previewSrc = selectedPreview || existingPreview;

  const addInformation = (data) => {
    setInfo((prev) => [...prev, data]);
    setModalOpen(false);
  };

  const handleFormSubmit = (data) => {
    if (!isEditing && !(data.image instanceof File)) {
      setImageError("Please select a cover image");
      return;
    }
    onSubmit({
      ...data,
      [nameField]: data[nameField].trim(),
    });
  };

  return (
    <>
      <ModalComponent
        toggle={modalOpen}
        setToggle={setModalOpen}
        addInformation={addInformation}
      />

      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <label htmlFor={nameField} className={labelClass}>
                {nameLabel}
              </label>
              <input
                id={nameField}
                type="text"
                placeholder={namePlaceholder}
                {...register(nameField, {
                  required: `${nameLabel} is required`,
                  validate: (v) =>
                    v.trim().length > 0 || `${nameLabel} cannot be blank`,
                })}
                className={inputClass}
              />
              {errors[nameField] && (
                <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                  {errors[nameField].message}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B]">
                  {isEditing
                    ? "Cover Image (Optional Replacement)"
                    : "Cover Image"}
                </span>
                {isEditing && !selectedPreview && (
                  <span className="font-nav text-[11px] text-[#687887] dark:text-[#94A3B8]">
                    Current cover kept if unchanged
                  </span>
                )}
              </div>
              <Controller
                name="image"
                control={control}
                render={({ field: { onChange } }) => (
                  <ImageUpload onChange={onChange} accept="image/*" />
                )}
              />
              {imageError && (
                <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                  {imageError}
                </p>
              )}
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C8A96B]">
                {previewLabel}
              </span>
              <span className="font-nav text-[11px] text-[#687887] dark:text-[#94A3B8]">
                {info.length} {info.length === 1 ? countSingular : countPlural}
              </span>
            </div>

            <div className="max-w-xs mx-auto rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] overflow-hidden">
              <div className="aspect-[4/3] w-full relative bg-[#10243A] flex items-center justify-center">
                {previewSrc ? (
                  <Image
                    fill
                    sizes="320px"
                    src={previewSrc}
                    alt={watchedName || "Cover preview"}
                    className="object-cover"
                    unoptimized={Boolean(selectedPreview)}
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-[#CBD5E1]">
                    <PhotoIcon className="w-10 h-10 text-[#C8A96B]" />
                    <span className="font-nav text-[11px]">Cover Preview</span>
                  </div>
                )}
              </div>
              <div className="p-4 space-y-1.5">
                <div className="w-7 h-[2px] bg-[#C8A96B]" />
                <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white leading-snug">
                  {watchedName?.trim() || nameLabel}
                </h3>
              </div>
            </div>
          </aside>
        </div>

        <div className="rounded-[12px] bg-[#F7F4EC]/60 dark:bg-[#0B1C2B]/60 border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B]">
                {sectionTitle} ({info.length})
              </span>
              <p className="text-xs text-[#687887] dark:text-[#94A3B8] mt-0.5">
                {sectionSubtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/50 hover:opacity-90 font-nav text-xs font-semibold transition-opacity cursor-pointer shrink-0"
            >
              <PlusIcon className="w-4 h-4" />
              <span>{addButtonLabel}</span>
            </button>
          </div>

          {info.length > 0 ? (
            <SportsTable info={info} setInfo={setInfo} />
          ) : (
            <p className="text-xs text-[#687887] dark:text-[#94A3B8] py-2">
              {emptyHint}
            </p>
          )}
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={isDisabled}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/60 hover:opacity-90 font-nav text-xs sm:text-sm font-semibold transition-opacity disabled:opacity-60 cursor-pointer"
          >
            {isDisabled
              ? isEditing
                ? "Saving..."
                : "Publishing..."
              : isEditing
                ? "Save Changes"
                : publishLabel}
          </button>

          {onCancel && (
            <button
              type="button"
              disabled={isDisabled}
              onClick={onCancel}
              className="px-4 py-2.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-xs font-nav font-semibold text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white transition-colors cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </>
  );
};

export default ActivityForm;
