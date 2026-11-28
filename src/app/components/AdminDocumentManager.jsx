"use client";
import Card from "@/app/components/card/Card";
import ImageUpload from "@/app/components/inputs/ImageUpload";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import pdfUploadService from "@/appwrite/pdfUploadService";
import {
  ArrowTopRightOnSquareIcon,
  DocumentTextIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import toast from "react-hot-toast";

const AdminDocumentManager = ({
  eyebrow = "Resource Library",
  uploadTitle = "Upload PDF Document",
  listTitle = "Published Documents",
  publicHref,
  fetchItems,
  createItem,
  deleteItem,
  useImageBucket = false,
  storageService = pdfUploadService,
  accept = "application/pdf,.pdf",
}) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadResetKey, setUploadResetKey] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const fetchItemsRef = useRef(fetchItems);
  fetchItemsRef.current = fetchItems;

  const loadDocuments = useCallback(async () => {
    setLoading(true);
    setFetchError(false);
    try {
      const res = await fetchItemsRef.current();
      setItems([...(res?.documents || [])].reverse());
    } catch (error) {
      console.error("Failed to fetch documents:", error);
      setFetchError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      (item.name || "").toLowerCase().includes(q)
    );
  }, [items, searchQuery]);

  const handleFileChange = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await storageService.uploadFile(file);
      if (uploaded) {
        const created = await createItem(uploaded);
        if (created) {
          setItems((prev) => [created, ...prev]);
        }
        setUploadResetKey((k) => k + 1);
        toast.success("Document uploaded successfully", {
          position: "top-right",
        });
      }
    } catch (error) {
      console.error("Failed to upload document:", error);
      toast.error("Failed to upload document", { position: "top-right" });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (data) => {
    if (!data?.$id) return;
    const fileId = data.link || data.pdfData;
    try {
      const result = await deleteItem(data.$id);
      if (result === false) {
        toast.error("Failed to delete document", { position: "top-right" });
        return;
      }
      if (fileId) {
        storageService.deleteFile(fileId).catch(() => {});
      }
      setItems((prev) => prev.filter((item) => item.$id !== data.$id));
      toast.success("Document deleted successfully", { position: "top-right" });
    } catch (error) {
      console.error("Failed to delete document:", error);
      toast.error("Failed to delete document", { position: "top-right" });
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Card */}
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              {eyebrow}
            </span>
            <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white mt-0.5">
              {uploadTitle}
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            {uploading && (
              <span className="px-3 py-1 rounded-full bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold">
                Uploading...
              </span>
            )}
            {publicHref && (
              <Link
                href={publicHref}
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#CBD5E1] transition-colors"
              >
                <span>Public Page</span>
                <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
              </Link>
            )}
          </div>
        </div>

        <ImageUpload
          onChange={handleFileChange}
          accept={accept}
          disabled={uploading}
          resetKey={uploadResetKey}
        />
      </section>

      {/* Published Documents Card */}
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
              {listTitle}
            </h2>
            {!loading && !fetchError && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                <DocumentTextIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                <span>
                  {items.length}{" "}
                  {items.length === 1 ? "Document" : "Documents"}
                </span>
              </span>
            )}
          </div>

          {!loading && !fetchError && items.length > 0 && (
            <div className="relative w-full sm:w-64 shrink-0">
              <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter documents..."
                aria-label="Filter documents"
                className="w-full pl-9 pr-8 py-1.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear filter"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A96A3] hover:text-[#10243A] dark:hover:text-white cursor-pointer"
                >
                  <XMarkIcon className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((row) => (
              <div
                key={row}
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
        ) : fetchError ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <DocumentTextIcon className="w-8 h-8 text-[#C8A96B] mx-auto" />
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                Unable to Load Documents
              </h3>
              <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                There was a network issue fetching these documents.
              </p>
            </div>
            <button
              type="button"
              onClick={loadDocuments}
              className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] border border-[#C8A96B]/50 hover:bg-[#C8A96B] hover:text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : items.length > 0 && filteredItems.length === 0 ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-8 text-center space-y-3">
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              No documents match &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="px-4 py-1.5 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold cursor-pointer"
            >
              Clear Filter
            </button>
          </div>
        ) : (
          <Card
            development={filteredItems}
            handleDelete={handleDelete}
            useImageBucket={useImageBucket}
          />
        )}
      </section>
    </div>
  );
};

export default AdminDocumentManager;
