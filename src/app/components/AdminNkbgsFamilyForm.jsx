"use client";
import ImageUpload from "@/app/components/inputs/ImageUpload";
import nkbgsFamilyService from "@/appwrite/appwriteNkbgsFamily";
import imageUploadService from "@/appwrite/imageUploadService";
import { AcademicCapIcon, UserIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const DEPARTMENT_OPTIONS = [
  "Management",
  "English",
  "Science",
  "Mathematics",
  "Commerce",
  "Economics",
  "Social Studies",
  "IT",
  "Psychology",
  "Physical Education",
  "Hindi & Sanskrit",
  "French & German",
  "Library",
  "Fine Arts",
  "Music",
  "Dance",
  "Sports",
  "Yoga",
  "Primary Wing",
  "Pre Primary Wing",
];

const inputClass =
  "w-full px-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-2";

const AdminNkbgsFamilyForm = ({ initialMember = null, onSuccess, onCancel }) => {
  const isEditing = Boolean(initialMember?.$id);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageError, setImageError] = useState("");
  const [selectedFilePreview, setSelectedFilePreview] = useState(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    defaultValues: {
      name: initialMember?.name || "",
      designation: initialMember?.designation || "",
      qualification: initialMember?.qualification || "",
      department: initialMember?.department || "",
      file: undefined,
    },
  });

  useEffect(() => {
    reset({
      name: initialMember?.name || "",
      designation: initialMember?.designation || "",
      qualification: initialMember?.qualification || "",
      department: initialMember?.department || "",
      file: undefined,
    });
    setImageError("");
  }, [initialMember, reset]);

  const watchedName = watch("name");
  const watchedDesignation = watch("designation");
  const watchedQualification = watch("qualification");
  const watchedDepartment = watch("department");
  const watchedFile = watch("file");

  useEffect(() => {
    if (!(watchedFile instanceof File)) {
      setSelectedFilePreview(null);
      return undefined;
    }
    const objectUrl = URL.createObjectURL(watchedFile);
    setSelectedFilePreview(objectUrl);
    setImageError("");
    return () => URL.revokeObjectURL(objectUrl);
  }, [watchedFile]);

  const existingPreviewUrl = initialMember?.file
    ? imageUploadService.getPreview(initialMember.file).href
    : null;
  const previewSrc = selectedFilePreview || existingPreviewUrl;

  const onSubmit = async (data) => {
    const newFile = data.file instanceof File ? data.file : null;
    if (!isEditing && !newFile) {
      setImageError("Please select a portrait image");
      return;
    }

    setIsSubmitting(true);
    try {
      let fileId = initialMember?.file || null;
      if (newFile) {
        const uploaded = await imageUploadService.uploadFile(newFile);
        if (!uploaded?.$id) {
          throw new Error("Image upload failed");
        }
        fileId = uploaded.$id;
      }

      const payload = {
        name: data.name.trim(),
        designation: data.designation.trim(),
        qualification: data.qualification.trim(),
        department: data.department,
        file: fileId,
      };

      if (isEditing) {
        const updated = await nkbgsFamilyService.updateNkbgsFamily(
          initialMember.$id,
          payload
        );
        if (newFile && initialMember.file && initialMember.file !== fileId) {
          imageUploadService.deleteFile(initialMember.file).catch(() => {});
        }
        toast.success("Member profile updated", { position: "top-right" });
        onSuccess?.(updated, "update");
      } else {
        const created = await nkbgsFamilyService.createNkbgsFamily(payload);
        toast.success("Member added to NKBGS Family", {
          position: "top-right",
        });
        reset({
          name: "",
          designation: "",
          qualification: "",
          department: "",
          file: undefined,
        });
        onSuccess?.(created, "create");
      }
    } catch (error) {
      console.error("Failed to save NKBGS Family member:", error);
      toast.error(
        isEditing ? "Failed to update member" : "Failed to add member",
        { position: "top-right" }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="lg:col-span-7 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className={labelClass}>
              Full Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="e.g. Ms. Reetu Yadav"
              {...register("name", {
                required: "Name is required",
                validate: (v) => v.trim().length > 0 || "Name cannot be blank",
              })}
              className={inputClass}
            />
            {errors.name && (
              <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="designation" className={labelClass}>
              Designation
            </label>
            <input
              id="designation"
              type="text"
              placeholder="e.g. Principal, PGT Economics"
              {...register("designation", {
                required: "Designation is required",
                validate: (v) =>
                  v.trim().length > 0 || "Designation cannot be blank",
              })}
              className={inputClass}
            />
            {errors.designation && (
              <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                {errors.designation.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="qualification" className={labelClass}>
              Qualification
            </label>
            <input
              id="qualification"
              type="text"
              placeholder="e.g. M.A., B.Ed."
              {...register("qualification", {
                required: "Qualification is required",
                validate: (v) =>
                  v.trim().length > 0 || "Qualification cannot be blank",
              })}
              className={inputClass}
            />
            {errors.qualification && (
              <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                {errors.qualification.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="department" className={labelClass}>
              Department
            </label>
            <select
              id="department"
              {...register("department", {
                required: "Please select a department",
              })}
              className={inputClass}
            >
              <option value="">Select department...</option>
              {DEPARTMENT_OPTIONS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept === "Management" ? "Management (Leadership)" : dept}
                </option>
              ))}
            </select>
            {errors.department && (
              <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                {errors.department.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B]">
              {isEditing ? "Portrait Photo (Optional Replacement)" : "Portrait Photo"}
            </span>
            {isEditing && !selectedFilePreview && (
              <span className="font-nav text-[11px] text-[#687887] dark:text-[#94A3B8]">
                Current photo kept if unchanged
              </span>
            )}
          </div>
          <Controller
            name="file"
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

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/60 hover:opacity-90 font-nav text-xs sm:text-sm font-semibold transition-opacity disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting
              ? isEditing
                ? "Saving..."
                : "Publishing..."
              : isEditing
                ? "Save Changes"
                : "Add Member"}
          </button>

          {onCancel && (
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onCancel}
              className="px-4 py-2.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-xs font-nav font-semibold text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white transition-colors cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Live Directory Card Preview */}
      <aside className="lg:col-span-5 rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C8A96B]">
            Live Directory Preview
          </span>
          <span className="font-nav text-[11px] text-[#687887] dark:text-[#94A3B8]">
            {watchedDepartment === "Management"
              ? "Leadership"
              : watchedDepartment || "Department"}
          </span>
        </div>

        <div className="max-w-xs mx-auto rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] overflow-hidden flex flex-col text-center">
          <div className="w-full p-2.5 bg-[#F7F4EC] dark:bg-[#0B1C2B] border-b border-[#E5E0D5] dark:border-[#1E354D]">
            <div className="aspect-square w-full relative overflow-hidden rounded-[8px] bg-white dark:bg-[#10243A] flex items-center justify-center">
              {previewSrc ? (
                <Image
                  fill
                  sizes="320px"
                  src={previewSrc}
                  alt={watchedName || "Member preview"}
                  className="object-cover object-top"
                  unoptimized={Boolean(selectedFilePreview)}
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-[#8A96A3]">
                  <UserIcon className="w-12 h-12" />
                  <span className="font-nav text-[11px] font-medium">
                    Portrait Preview
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="p-4 flex flex-col items-center">
            <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white leading-snug">
              {watchedName?.trim() || "Member Name"}
            </h3>
            <div className="w-8 h-[2px] bg-[#C8A96B] my-2" />
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.12em] text-[#B59454] dark:text-[#C8A96B]">
              {watchedDesignation?.trim() || "Designation"}
            </p>
            <p className="mt-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[11px] font-medium text-[#687887] dark:text-[#CBD5E1]">
              <AcademicCapIcon className="w-3 h-3 text-[#C8A96B] shrink-0" />
              <span>{watchedQualification?.trim() || "Qualification"}</span>
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default AdminNkbgsFamilyForm;
