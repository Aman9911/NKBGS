"use client";
import ImageUpload from "@/app/components/inputs/ImageUpload";
import academicUpdateService from "@/appwrite/appwriteAcademicUpdate";
import pdfUploadService from "@/appwrite/pdfUploadService";
import {
  DocumentTextIcon,
  PlusIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const CLASSES = [
  { value: "I", label: "Class I" },
  { value: "II", label: "Class II" },
  { value: "III", label: "Class III" },
  { value: "IV", label: "Class IV" },
  { value: "V", label: "Class V" },
  { value: "VI", label: "Class VI" },
  { value: "VII", label: "Class VII" },
  { value: "VIII", label: "Class VIII" },
  { value: "IX", label: "Class IX" },
  { value: "X", label: "Class X" },
  { value: "XI", label: "Class XI" },
  { value: "XII", label: "Class XII" },
];

const inputClass =
  "w-full px-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-2";

const AcademicUpdateForm = ({ defaultClass = "", onSuccess }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    defaultValues: {
      class: defaultClass,
      title: "",
    },
  });

  const [subjects, setSubjects] = useState([]);
  const [subjectName, setSubjectName] = useState("");
  const [subjectFile, setSubjectFile] = useState(null);
  const [uploadKey, setUploadKey] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddSubject = () => {
    const trimmed = subjectName.trim();
    if (!trimmed) {
      toast.error("Please enter a subject name", { position: "top-right" });
      return;
    }
    if (!subjectFile) {
      toast.error("Please attach a PDF file for the subject", {
        position: "top-right",
      });
      return;
    }

    setSubjects((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        subject: trimmed,
        file: subjectFile,
      },
    ]);
    setSubjectName("");
    setSubjectFile(null);
    setUploadKey((k) => k + 1);
  };

  const handleRemoveSubject = (id) => {
    setSubjects((prev) => prev.filter((item) => item.id !== id));
  };

  const onSubmit = async (formData) => {
    if (subjects.length === 0) {
      toast.error("Please add at least one subject with its PDF", {
        position: "top-right",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const subjectIds = await Promise.all(
        subjects.map(async (entry) => {
          const uploadedFile = await pdfUploadService.uploadFile(entry.file);
          if (!uploadedFile?.$id) {
            throw new Error(`Failed to upload PDF for ${entry.subject}`);
          }
          const createdSubject = await academicUpdateService.createSubject({
            subject: entry.subject,
            link: uploadedFile.$id,
          });
          return createdSubject.$id;
        })
      );

      await academicUpdateService.createAcademicUpdate({
        class: formData.class,
        title: formData.title.trim(),
        subject: subjectIds,
      });

      toast.success("Academic update published successfully", {
        position: "top-right",
      });
      reset({ class: formData.class, title: "" });
      setSubjects([]);
      setSubjectName("");
      setSubjectFile(null);
      setUploadKey((k) => k + 1);
      if (onSuccess) {
        await onSuccess(formData.class);
      }
    } catch (error) {
      console.error("Failed to publish academic update:", error);
      toast.error("Failed to publish academic update", {
        position: "top-right",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-3xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="class" className={labelClass}>
            Class
          </label>
          <select
            id="class"
            {...register("class", { required: "Please select a class" })}
            className={inputClass}
          >
            <option value="">Select a class</option>
            {CLASSES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.class && (
            <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
              {errors.class.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="title" className={labelClass}>
            Section Title
          </label>
          <input
            id="title"
            type="text"
            placeholder="e.g. Syllabus, Holiday Homework"
            {...register("title", { required: "Section title is required" })}
            className={inputClass}
          />
          {errors.title && (
            <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
              {errors.title.message}
            </p>
          )}
        </div>
      </div>

      {/* Subject & PDF Builder */}
      <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-serif text-base font-bold text-[#10243A] dark:text-white">
              Subjects &amp; Documents
            </h3>
            <p className="text-xs text-[#687887] dark:text-[#94A3B8]">
              Add one or more subjects with their PDF files before publishing.
            </p>
          </div>
          {subjects.length > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
              {subjects.length}{" "}
              {subjects.length === 1 ? "Subject" : "Subjects"} Queued
            </span>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="subject-name" className={labelClass}>
              Subject Name
            </label>
            <input
              id="subject-name"
              type="text"
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              placeholder="e.g. Mathematics, English, Hindi"
              className="w-full px-4 py-2.5 rounded-[8px] text-sm bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200"
            />
          </div>

          <div>
            <span className={labelClass}>Subject PDF</span>
            <ImageUpload
              key={uploadKey}
              onChange={setSubjectFile}
              accept="application/pdf,.pdf"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleAddSubject}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[8px] bg-white dark:bg-[#10243A] border border-[#C8A96B] text-[#10243A] dark:text-[#C8A96B] hover:bg-[#C8A96B] hover:text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
            >
              <PlusIcon className="w-4 h-4" />
              <span>Add Subject to List</span>
            </button>
          </div>
        </div>

        {subjects.length > 0 && (
          <div className="pt-3 border-t border-[#E5E0D5] dark:border-[#1E354D] space-y-2">
            <span className="block font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-[#687887] dark:text-[#94A3B8]">
              Queued Subjects ({subjects.length})
            </span>
            <ul className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D] rounded-[8px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D]">
              {subjects.map((item) => (
                <li
                  key={item.id}
                  className="px-4 py-2.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#C8A96B] shrink-0">
                      <DocumentTextIcon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#10243A] dark:text-white truncate">
                        {item.subject}
                      </p>
                      <p className="text-xs text-[#687887] dark:text-[#94A3B8] truncate">
                        {item.file?.name}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveSubject(item.id)}
                    aria-label={`Remove ${item.subject}`}
                    className="p-1.5 rounded-[8px] text-[#687887] hover:text-rose-600 hover:bg-rose-50 dark:text-[#94A3B8] dark:hover:text-rose-400 dark:hover:bg-rose-950/50 transition-colors cursor-pointer shrink-0"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/60 hover:opacity-90 font-nav text-xs sm:text-sm font-semibold transition-opacity disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? "Publishing Update..." : "Publish Academic Update"}
        </button>
      </div>
    </form>
  );
};

export default AcademicUpdateForm;
