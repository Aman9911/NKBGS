"use client";
import clubService from "@/appwrite/appwriteClub";
import sportService from "@/appwrite/appwriteSport";
import pdfUploadService from "@/appwrite/pdfUploadService";
import {
  ArrowTopRightOnSquareIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import React, { useState } from "react";
import toast from "react-hot-toast";

const SportsTable = ({ info = [], setInfo }) => {
  const [openingKey, setOpeningKey] = useState(null);
  const [deletingKey, setDeletingKey] = useState(null);

  if (!info || info.length === 0) return null;

  const handleFilePreview = async (details, rowKey) => {
    if (!details) {
      toast.error("No PDF attached", { position: "top-right" });
      return;
    }
    if (details instanceof File) {
      const localUrl = URL.createObjectURL(details);
      window.open(localUrl);
      return;
    }

    setOpeningKey(rowKey);
    try {
      const fileDownload = await pdfUploadService.getFileDownload(details);
      const blob = await fetch(fileDownload.href).then((res) => res.blob());
      const url = URL.createObjectURL(blob);
      if (url) {
        window.open(url);
      }
    } catch (error) {
      console.error("Failed to preview PDF:", error);
      toast.error("Unable to open PDF", { position: "top-right" });
    } finally {
      setOpeningKey(null);
    }
  };

  const formatDate = (isoDate) => {
    if (!isoDate) return "—";
    const parsed = new Date(isoDate);
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    });
  };

  const handleDelete = async (item, index) => {
    const rowKey = item.$id || `${item.date}-${index}`;
    setDeletingKey(rowKey);
    try {
      if (item.$id) {
        if (item.competitionName) {
          await sportService.deleteSportDetail(item.$id);
        } else {
          await clubService.deleteClubDetail(item.$id);
        }
        if (item.details && typeof item.details === "string") {
          pdfUploadService.deleteFile(item.details).catch(() => {});
        }
      }

      setInfo((prev) =>
        prev.filter((entry, idx) =>
          item.$id ? entry.$id !== item.$id : idx !== index
        )
      );
      toast.success("Event removed", { position: "top-right" });
    } catch (error) {
      console.error("Failed to remove entry:", error);
      toast.error("Failed to remove entry", { position: "top-right" });
    } finally {
      setDeletingKey(null);
    }
  };

  return (
    <div className="overflow-x-auto rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] bg-white dark:bg-[#10243A] shadow-[0_4px_16px_rgba(16,36,58,0.04)]">
      <table className="min-w-full text-xs sm:text-sm">
        <thead className="bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs uppercase tracking-wider">
          <tr className="border-b border-[#C8A96B]/40">
            <th className="text-left px-5 py-3.5 font-semibold">Date</th>
            <th className="text-left px-5 py-3.5 font-semibold">
              {info[0]?.competitionName
                ? "Name of the Competition"
                : "Event Name"}
            </th>
            <th className="text-right px-5 py-3.5 font-semibold">Details</th>
            {setInfo && (
              <th className="text-right px-5 py-3.5 font-semibold">Action</th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
          {info.map((item, index) => {
            const rowKey = item.$id || `${item.date}-${index}`;
            const isOpening = openingKey === rowKey;
            const isDeleting = deletingKey === rowKey;

            return (
              <tr
                key={rowKey}
                className="text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC]/70 dark:hover:bg-[#0B1C2B]/70 transition-colors"
              >
                <td className="px-5 py-3.5 whitespace-nowrap font-medium">
                  {formatDate(item.date)}
                </td>
                <td className="px-5 py-3.5 font-semibold text-[#10243A] dark:text-white">
                  {item.competitionName || item.eventName}
                </td>
                <td className="px-5 py-3.5 text-right">
                  <button
                    type="button"
                    disabled={isOpening}
                    onClick={() => handleFilePreview(item.details, rowKey)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    <span>{isOpening ? "Opening..." : "View PDF"}</span>
                    <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                  </button>
                </td>
                {setInfo && (
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      disabled={isDeleting}
                      aria-label={`Delete ${item.competitionName || item.eventName}`}
                      onClick={() => handleDelete(item, index)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[7px] bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white hover:border-rose-600 font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      <TrashIcon className="w-3.5 h-3.5" />
                      <span>{isDeleting ? "Removing..." : "Remove"}</span>
                    </button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default SportsTable;
