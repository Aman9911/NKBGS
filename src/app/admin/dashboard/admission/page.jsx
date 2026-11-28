"use client";
import Card from "@/app/components/card/Card";
import ImageUpload from "@/app/components/inputs/ImageUpload";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import admissionService from "@/appwrite/appwriteAdmission";
import pdfUploadService from "@/appwrite/pdfUploadService";
import {
  ArrowTopRightOnSquareIcon,
  ArrowUpTrayIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const Admission = () => {
  const [admission, setAdmission] = useState([]);
  const [admissionProcess, setAdmissionProcess] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploadingCircular, setUploadingCircular] = useState(false);
  const [updatingRowId, setUpdatingRowId] = useState(null);
  const [openingRowId, setOpeningRowId] = useState(null);

  useEffect(() => {
    let active = true;
    admissionService
      .getAdmission()
      .then((data) => {
        if (!active || !data?.documents) return;
        setAdmission(data.documents.filter((item) => item.tag === null));
        setAdmissionProcess(
          data.documents.filter((item) => item.tag !== null)
        );
      })
      .catch((error) => {
        console.error("Failed to fetch admission records:", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleFileChange = async (file) => {
    if (!file) return;
    setUploadingCircular(true);
    try {
      const pdf = await pdfUploadService.uploadFile(file);
      if (pdf) {
        const data = await admissionService.createAdmission({
          name: pdf.name,
          pdfData: pdf.$id,
        });
        setAdmission((prev) => [...prev, data]);
        toast.success("Document uploaded successfully", {
          position: "top-right",
        });
      }
    } catch (error) {
      console.error("Failed to upload admission document:", error);
      toast.error("Failed to upload document", { position: "top-right" });
    } finally {
      setUploadingCircular(false);
    }
  };

  const handleDelete = (data) => {
    if (!data) return;
    const fileId = data.pdfData || data.link;
    admissionService.deleteAdmission(data.$id);
    if (fileId) {
      pdfUploadService.deleteFile(fileId);
    }
    setAdmission((prev) => prev.filter((mod) => mod.$id !== data.$id));
    toast.success("Document deleted successfully", { position: "top-right" });
  };

  const handleChange = async (id, e) => {
    const pdfData = e.target.files?.[0];
    if (!id || !pdfData) return;
    setUpdatingRowId(id);
    try {
      const existing = admissionProcess.find((item) => item.$id === id);
      if (existing?.pdfData) {
        await pdfUploadService.deleteFile(existing.pdfData);
      }
      const pdf = await pdfUploadService.uploadFile(pdfData);
      if (pdf) {
        await admissionService.updateAdmission(id, { pdfData: pdf.$id });
        setAdmissionProcess((prev) =>
          prev.map((item) =>
            item.$id === id ? { ...item, pdfData: pdf.$id } : item
          )
        );
        toast.success("Registration PDF updated", { position: "top-right" });
      }
    } catch (error) {
      console.error("Failed to update registration PDF:", error);
      toast.error("Failed to update registration PDF", {
        position: "top-right",
      });
    } finally {
      setUpdatingRowId(null);
      e.target.value = "";
    }
  };

  const handlePreviewRowPdf = async (fileId, rowId) => {
    if (!fileId) {
      toast.error("No PDF uploaded for this slot yet.", {
        position: "top-right",
      });
      return;
    }
    setOpeningRowId(rowId);
    try {
      const fileDownload = await pdfUploadService.getFileDownload(fileId);
      const blob = await fetch(fileDownload.href).then((res) => res.blob());
      const url = URL.createObjectURL(blob);
      if (url) {
        window.open(url);
      }
    } catch (error) {
      console.error("Failed to preview PDF:", error);
      toast.error("Unable to open PDF.", { position: "top-right" });
    } finally {
      setOpeningRowId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Section 1: Registration Criteria PDFs */}
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Admission Process Page
            </span>
            <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white mt-0.5">
              Registration &amp; Criteria PDFs
            </h2>
          </div>
          {!loading && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
              {admissionProcess.length}{" "}
              {admissionProcess.length === 1 ? "Slot" : "Slots"}
            </span>
          )}
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <SkeletonBlock className="w-10 h-10 rounded-[8px]" />
                  <SkeletonBlock className="h-5 w-40" />
                </div>
                <SkeletonBlock className="h-9 w-36 rounded-[8px]" />
              </div>
            ))}
          </div>
        ) : admissionProcess.length === 0 ? (
          <p className="text-sm text-[#687887] dark:text-[#CBD5E1] py-2">
            No registration criteria slots configured.
          </p>
        ) : (
          <div className="space-y-3">
            {admissionProcess.map((item) => {
              const isUpdating = updatingRowId === item.$id;
              const isOpening = openingRowId === item.$id;
              return (
                <div
                  key={item.$id}
                  className="rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] transition-colors p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/50 text-[#C8A96B] flex items-center justify-center shrink-0">
                      <DocumentTextIcon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-serif text-base sm:text-lg font-bold text-[#10243A] dark:text-white truncate">
                        {item.name}
                      </p>
                      <span className="font-nav text-[11px] font-medium text-[#687887] dark:text-[#94A3B8]">
                        {item.pdfData
                          ? "Active PDF attached"
                          : "No PDF uploaded yet"}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    {item.pdfData && (
                      <button
                        type="button"
                        disabled={isOpening}
                        onClick={() =>
                          handlePreviewRowPdf(item.pdfData, item.$id)
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B] transition-colors disabled:opacity-60 cursor-pointer"
                      >
                        <span>{isOpening ? "Opening..." : "View Current"}</span>
                        <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                      </button>
                    )}

                    <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/50 hover:opacity-90 font-nav text-xs font-semibold shadow-sm transition-opacity cursor-pointer">
                      <ArrowUpTrayIcon className="w-3.5 h-3.5" />
                      <span>{isUpdating ? "Uploading..." : "Replace PDF"}</span>
                      <input
                        type="file"
                        accept="application/pdf,.pdf"
                        disabled={isUpdating}
                        className="sr-only"
                        onChange={(e) => handleChange(item.$id, e)}
                      />
                    </label>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 2: Pre-School Admission Circulars */}
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Pre-School Admission Page
            </span>
            <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white mt-0.5">
              Admission Notices &amp; Circulars
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {uploadingCircular && (
              <span className="px-3 py-1 rounded-full bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold">
                Uploading...
              </span>
            )}
            {!loading && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                <DocumentTextIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                <span>
                  {admission.length}{" "}
                  {admission.length === 1 ? "Document" : "Documents"}
                </span>
              </span>
            )}
          </div>
        </div>

        <ImageUpload
          onChange={handleFileChange}
          accept="application/pdf,.pdf"
        />

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-4 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <SkeletonBlock className="w-11 h-11 rounded-[10px]" />
                  <div className="space-y-2 flex-1">
                    <SkeletonBlock className="h-3 w-20" />
                    <SkeletonBlock className="h-4 w-3/4" />
                  </div>
                </div>
                <SkeletonBlock className="h-8 w-full rounded-[7px]" />
              </div>
            ))}
          </div>
        ) : (
          <Card development={admission} handleDelete={handleDelete} />
        )}
      </section>
    </div>
  );
};

export default Admission;
