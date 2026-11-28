"use client";
import SportCard from "@/app/components/SportCard";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import imageUploadService from "@/appwrite/imageUploadService";
import pdfUploadService from "@/appwrite/pdfUploadService";
import {
  ArrowTopRightOnSquareIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  SparklesIcon,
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

const AdminActivityManager = ({
  eyebrow,
  listTitle,
  createTitle,
  itemSingular,
  itemPlural,
  badgeSingular,
  badgePlural,
  searchPlaceholder,
  addButtonLabel,
  emptyTitle,
  emptySubtitle,
  emptyCtaLabel,
  publicHref,
  detailBasePath,
  nameField,
  detailLinkField,
  detailTitleField,
  FormComponent,
  fetchItems,
  createItem,
  createDetail,
  deleteItem,
  getDetailById,
  deleteDetail,
  Icon = SparklesIcon,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [info, setInfo] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchItemsRef = useRef(fetchItems);
  fetchItemsRef.current = fetchItems;

  const loadItems = useCallback(async () => {
    setLoading(true);
    setFetchError(false);
    try {
      const data = await fetchItemsRef.current();
      setItems([...(data?.documents || [])].reverse());
    } catch (error) {
      console.error(`Failed to fetch ${itemPlural}:`, error);
      setFetchError(true);
    } finally {
      setLoading(false);
    }
  }, [itemPlural]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return items;
    return items.filter((item) =>
      (item[nameField] || "").toLowerCase().includes(query)
    );
  }, [items, searchQuery, nameField]);

  const onSubmit = async (data) => {
    if (!(data?.image instanceof File)) {
      toast.error(`Please select a cover image for the ${itemSingular.toLowerCase()}`, {
        position: "top-right",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const image = await imageUploadService.uploadFile(data.image);
      if (!image?.$id) {
        throw new Error("Cover image upload failed");
      }

      const detailIds = (
        await Promise.all(
          info.map(async (item) => {
            const uploadedPdf =
              item.details instanceof File
                ? await pdfUploadService.uploadFile(item.details)
                : null;
            const pdfId = uploadedPdf?.$id || item.details;
            if (!pdfId) return null;

            const createdDetail = await createDetail({
              date: item.date,
              [detailTitleField]: item[detailTitleField],
              details: pdfId,
            });
            return createdDetail?.$id || null;
          })
        )
      ).filter(Boolean);

      const created = await createItem({
        [nameField]: data[nameField],
        image: image.$id,
        [detailLinkField]: detailIds,
      });

      if (created) {
        setItems((prev) => [created, ...prev]);
      }
      setInfo([]);
      setShowForm(false);
      toast.success(`${itemSingular} published successfully`, {
        position: "top-right",
      });
    } catch (error) {
      console.error(`Failed to create ${itemSingular}:`, error);
      toast.error(`Failed to publish ${itemSingular.toLowerCase()}`, {
        position: "top-right",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOnDelete = async (id) => {
    if (!id) return;
    const deletedData = items.find((item) => item.$id === id);
    if (!deletedData) return;

    setDeletingId(id);
    try {
      const ok = await deleteItem(id);
      if (!ok) {
        toast.error(`Failed to delete ${itemSingular.toLowerCase()}`, {
          position: "top-right",
        });
        return;
      }

      if (deletedData.image) {
        imageUploadService.deleteFile(deletedData.image).catch(() => {});
      }

      const detailIds = Array.isArray(deletedData[detailLinkField])
        ? deletedData[detailLinkField]
        : [];
      await Promise.allSettled(
        detailIds.map(async (detailId) => {
          try {
            const detail = await getDetailById(detailId);
            if (detail?.details) {
              await pdfUploadService.deleteFile(detail.details);
            }
          } catch {
            // Continue deleting detail record even if PDF lookup fails
          }
          await deleteDetail(detailId);
        })
      );

      setItems((prev) => prev.filter((item) => item.$id !== id));
      setConfirmDeleteId(null);
      toast.success(`${itemSingular} deleted successfully`, {
        position: "top-right",
      });
    } catch (error) {
      console.error(`Failed to delete ${itemSingular}:`, error);
      toast.error(`Failed to delete ${itemSingular.toLowerCase()}`, {
        position: "top-right",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setInfo([]);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              {eyebrow}
            </span>
            <div className="flex flex-wrap items-center gap-3 mt-0.5">
              <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
                {showForm ? createTitle : listTitle}
              </h2>
              {!loading && !showForm && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                  <Icon className="w-3.5 h-3.5 text-[#C8A96B]" />
                  <span>
                    {items.length}{" "}
                    {items.length === 1 ? itemSingular : itemPlural}
                  </span>
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {!showForm && items.length > 0 && (
              <div className="relative w-full sm:w-64">
                <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  aria-label={searchPlaceholder}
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

            {!showForm && publicHref && (
              <Link
                href={publicHref}
                target="_blank"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#CBD5E1] transition-colors shrink-0"
              >
                <span>Public Page</span>
                <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
              </Link>
            )}

            <button
              type="button"
              onClick={() => {
                if (showForm) {
                  closeForm();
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
                  <span>{addButtonLabel}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Form or Grid */}
        {showForm ? (
          <FormComponent
            onSubmit={onSubmit}
            info={info}
            setInfo={setInfo}
            isDisabled={isSubmitting}
            onCancel={closeForm}
          />
        ) : loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] overflow-hidden"
              >
                <SkeletonBlock className="aspect-[4/3] w-full rounded-none" />
                <div className="p-4 space-y-2">
                  <SkeletonBlock className="h-5 w-2/3" />
                </div>
                <div className="px-3.5 py-2.5 border-t border-[#E5E0D5] dark:border-[#1E354D] flex justify-between">
                  <SkeletonBlock className="h-7 w-20 rounded-[7px]" />
                  <SkeletonBlock className="h-7 w-20 rounded-[7px]" />
                </div>
              </div>
            ))}
          </div>
        ) : fetchError ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <Icon className="w-8 h-8 text-[#C8A96B] mx-auto" />
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                Unable to Load {itemPlural}
              </h3>
              <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                There was a network issue loading these records.
              </p>
            </div>
            <button
              type="button"
              onClick={loadItems}
              className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] border border-[#C8A96B]/50 hover:bg-[#C8A96B] hover:text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <div className="mx-auto w-11 h-11 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#C8A96B]">
              <Icon className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                {emptyTitle}
              </h3>
              <p className="text-sm text-[#687887] dark:text-[#94A3B8] max-w-md mx-auto">
                {emptySubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
            >
              <PlusIcon className="w-4 h-4" />
              <span>{emptyCtaLabel}</span>
            </button>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-8 text-center space-y-3">
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              No {itemPlural.toLowerCase()} match &ldquo;{searchQuery}&rdquo;.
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map((item) => {
              const count = Array.isArray(item[detailLinkField])
                ? item[detailLinkField].length
                : 0;
              return (
                <SportCard
                  key={item.$id}
                  id={item.$id}
                  image={item.image}
                  title={item[nameField]}
                  badgeText={`${count} ${
                    count === 1 ? badgeSingular : badgePlural
                  }`}
                  handleOnDelete={handleOnDelete}
                  path={detailBasePath}
                  isConfirmingDelete={confirmDeleteId === item.$id}
                  onRequestDelete={(id) => setConfirmDeleteId(id)}
                  onCancelDelete={() => setConfirmDeleteId(null)}
                  isDeleting={deletingId === item.$id}
                />
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminActivityManager;
