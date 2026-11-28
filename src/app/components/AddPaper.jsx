"use client";
import ImageUpload from "@/app/components/inputs/ImageUpload";
import previousYearPaperService from "@/appwrite/appwritePreviousYearPaper";
import pdfUploadService from "@/appwrite/pdfUploadService";
import { getPaper } from "@/store/previousPaperSlice";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

const inputClass =
  "w-full px-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-2";

const AddPaper = ({ setPreviousPaper, previousPaper = [], onSuccess }) => {
  const [paper, setPaper] = useState(null);
  const [isDisabled, setIsDisabled] = useState(false);
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    if (!paper) {
      toast.error("Please select a PDF file to upload", {
        position: "top-right",
      });
      return;
    }
    setIsDisabled(true);
    try {
      const fileData = await pdfUploadService.uploadFile(paper);
      if (fileData) {
        const newData =
          await previousYearPaperService.createPreviousYearPaper({
            ...data,
            class: data.class.toUpperCase(),
            fileData: fileData.$id,
          });
        const next = [newData, ...previousPaper];
        setPreviousPaper(next);
        dispatch(getPaper(next));
        reset();
        setPaper(null);
        toast.success("Paper uploaded successfully.", {
          position: "top-right",
        });
        if (onSuccess) onSuccess();
      }
    } catch (error) {
      console.error("Failed to upload paper:", error);
      toast.error("Failed to upload paper", { position: "top-right" });
    } finally {
      setIsDisabled(false);
    }
  };

  return (
    <form className="space-y-5 max-w-2xl" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="class" className={labelClass}>
            Class
          </label>
          <input
            id="class"
            type="text"
            placeholder="e.g. X, XII, VIII"
            {...register("class", { required: "Class is required" })}
            className={inputClass}
          />
          {errors.class && (
            <p className="text-red-600 dark:text-red-400 text-xs mt-1.5 font-medium">
              {errors.class.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="subject" className={labelClass}>
            Subject
          </label>
          <input
            id="subject"
            type="text"
            placeholder="e.g. Mathematics, English"
            {...register("subject", { required: "Subject is required" })}
            className={inputClass}
          />
          {errors.subject && (
            <p className="text-red-600 dark:text-red-400 text-xs mt-1.5 font-medium">
              {errors.subject.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="examType" className={labelClass}>
            Exam Type
          </label>
          <input
            id="examType"
            type="text"
            placeholder="e.g. PA1, Mid Term, Final Paper"
            {...register("examType", { required: "Exam type is required" })}
            className={inputClass}
          />
          {errors.examType && (
            <p className="text-red-600 dark:text-red-400 text-xs mt-1.5 font-medium">
              {errors.examType.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="session" className={labelClass}>
            Academic Session
          </label>
          <input
            id="session"
            type="text"
            placeholder="e.g. 2024-25"
            {...register("session", { required: "Session is required" })}
            className={inputClass}
          />
          {errors.session && (
            <p className="text-red-600 dark:text-red-400 text-xs mt-1.5 font-medium">
              {errors.session.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <span className={labelClass}>Question Paper PDF</span>
        <ImageUpload
          onChange={(file) => setPaper(file)}
          accept="application/pdf,.pdf"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isDisabled}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/60 hover:opacity-90 font-nav text-xs sm:text-sm font-semibold transition-opacity disabled:opacity-60 cursor-pointer"
        >
          {isDisabled ? "Uploading Paper..." : "Publish Question Paper"}
        </button>
      </div>
    </form>
  );
};

export default AddPaper;
