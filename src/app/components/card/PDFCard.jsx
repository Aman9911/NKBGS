"use client";
import previousYearPaperService from "@/appwrite/appwritePreviousYearPaper";
import pdfUploadService from "@/appwrite/pdfUploadService";
import { getPaper } from "@/store/previousPaperSlice";
import {
  ArrowTopRightOnSquareIcon,
  DocumentTextIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

const PDFCard = ({ data, setPreviousPaper, previousPaper }) => {
  const dispatch = useDispatch();
  const [opening, setOpening] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const title =
    data.title ||
    [data.subject, data.examType].filter(Boolean).join(" — ") ||
    "Question Paper";

  const handleOnDelete = async () => {
    if (!data || deleting) return;
    setDeleting(true);
    try {
      await previousYearPaperService.deletePreviousYearPaper(data.$id);
      if (data.fileData) {
        await pdfUploadService.deleteFile(data.fileData);
      }
      const next = previousPaper.filter((paper) => paper.$id !== data.$id);
      setPreviousPaper(next);
      dispatch(getPaper(next));
      toast.success("Paper deleted successfully", { position: "top-right" });
    } catch (error) {
      console.error("Failed to delete paper:", error);
      toast.error("Failed to delete paper", { position: "top-right" });
    } finally {
      setDeleting(false);
    }
  };

  const handlePreview = async () => {
    if (!data.fileData) {
      toast.error("PDF file is missing for this entry.", {
        position: "top-right",
      });
      return;
    }
    setOpening(true);
    try {
      const fileDownload = await pdfUploadService.getFileDownload(
        data.fileData
      );
      const blob = await fetch(fileDownload.href).then((res) => res.blob());
      const url = URL.createObjectURL(blob);
      if (url) {
        window.open(url);
      }
    } catch (error) {
      console.error("Failed to open PDF:", error);
      toast.error("Unable to open PDF.", { position: "top-right" });
    } finally {
      setOpening(false);
    }
  };

  return (
    <div className="group rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] shadow-[0_4px_16px_rgba(16,36,58,0.04)] hover:shadow-[0_10px_24px_rgba(16,36,58,0.09)] transition-all duration-200 p-4 flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span className="w-11 h-11 rounded-[10px] bg-[#10243A] border border-[#C8A96B]/50 text-[#C8A96B] flex items-center justify-center shrink-0">
            <DocumentTextIcon className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              {data.class && (
                <span className="px-2 py-0.5 rounded-full bg-[#10243A] text-[#C8A96B] font-nav text-[10px] font-semibold uppercase tracking-wider">
                  Class {data.class}
                </span>
              )}
              {data.session && (
                <span className="font-nav text-[11px] font-semibold text-[#687887] dark:text-[#94A3B8]">
                  {data.session}
                </span>
              )}
            </div>
            <h3 className="font-serif text-base font-bold text-[#10243A] dark:text-white leading-snug line-clamp-2 mt-1">
              {title}
            </h3>
          </div>
        </div>

        <button
          type="button"
          disabled={deleting}
          aria-label={`Delete ${title}`}
          onClick={handleOnDelete}
          className="shrink-0 p-1.5 rounded-[8px] bg-white dark:bg-[#10243A] border border-rose-200 dark:border-rose-800/60 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
        >
          <TrashIcon className="w-4 h-4" />
        </button>
      </div>

      <div className="pt-3 border-t border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-between gap-2">
        <span className="font-nav text-[11px] font-semibold text-[#B59454] dark:text-[#C8A96B] truncate">
          {data.examType || "Examination Paper"}
        </span>
        <button
          type="button"
          disabled={opening}
          onClick={handlePreview}
          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] text-xs font-nav font-semibold text-[#10243A] dark:text-[#C8A96B] transition-colors disabled:opacity-60 cursor-pointer"
        >
          <span>{opening ? "Opening..." : "Preview PDF"}</span>
          <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
        </button>
      </div>
    </div>
  );
};

export default PDFCard;
