"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import sportService from "@/appwrite/appwriteSport";
import clubService from "@/appwrite/appwriteClub";
import imageUploadService from "@/appwrite/imageUploadService";
import pdfUploadService from "@/appwrite/pdfUploadService";
import {
  ArrowDownTrayIcon,
  CalendarDaysIcon,
  MagnifyingGlassIcon,
  MagnifyingGlassPlusIcon,
  TrophyIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

const formatDate = (isoDate) => {
  if (!isoDate) return "";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
};

const ActivityDetailView = ({ id, kind }) => {
  const isSport = kind === "sport";
  const [itemData, setItemData] = useState(null);
  const [siblings, setSiblings] = useState([]);
  const [info, setInfo] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [openingId, setOpeningId] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSearchQuery("");

    const fetchDetails = async () => {
      try {
        const [record, allList] = await Promise.all([
          isSport ? sportService.getSportById(id) : clubService.getClubById(id),
          isSport ? sportService.getSport() : clubService.getClub(),
        ]);

        if (!active) return;
        if (allList?.documents) {
          setSiblings(allList.documents);
        }

        if (record) {
          setItemData(record);
          const links = isSport
            ? record.sportDetailLink || []
            : record.clubDetailLink || [];
          const details = await Promise.all(
            links.map((detailId) =>
              isSport
                ? sportService.getSportDetailById(detailId)
                : clubService.getClubDetailById(detailId)
            )
          );

          if (!active) return;
          const validDetails = details
            .filter(Boolean)
            .sort((a, b) => new Date(b.date) - new Date(a.date));
          setInfo(validDetails);
        }
      } catch (error) {
        console.error(
          `Failed to fetch ${isSport ? "sport" : "club"} details:`,
          error
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchDetails();
    return () => {
      active = false;
    };
  }, [id, isSport]);

  const handleFilePreview = async (fileId, rowKey) => {
    setOpeningId(rowKey);
    try {
      const fileDownload = await pdfUploadService.getFileDownload(fileId);
      const blob = await fetch(fileDownload.href).then((res) => res.blob());
      const url = URL.createObjectURL(blob);
      if (url) {
        window.open(url);
      }
    } catch (error) {
      console.error("Failed to open PDF document:", error);
    } finally {
      setOpeningId(null);
    }
  };

  const title = isSport
    ? itemData?.sportName || "Sport"
    : itemData?.clubName || "Club";
  const eyebrow = isSport ? "Sports Academy" : "Student Club";
  const subtitle = isSport
    ? "Training highlights, tournament participation, and championship achievements."
    : "Curated activities, student initiatives, and club event highlights.";
  const imageHref = itemData?.image
    ? imageUploadService.getPreview(itemData.image).href
    : null;

  const filteredInfo = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return info;
    return info.filter((row) =>
      `${row.competitionName || row.eventName || ""} ${formatDate(row.date)}`
        .toLowerCase()
        .includes(query)
    );
  }, [info, searchQuery]);

  return (
    <Container>
      <PageHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        {/* Sibling Quick-Switch Pill Bar */}
        {siblings.length > 1 && (
          <div className="flex justify-center">
            <nav
              aria-label={isSport ? "Sports selector" : "Clubs selector"}
              className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-1.5 shadow-[0_6px_20px_rgba(16,36,58,0.06)]"
            >
              {siblings.map((item) => {
                const name = isSport ? item.sportName : item.clubName;
                const href = isSport
                  ? `/sports/${item.$id}`
                  : `/clubs/${item.$id}`;
                const active = item.$id === id;
                return (
                  <Link
                    key={item.$id}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`px-3.5 py-1.5 rounded-[8px] font-nav text-xs font-semibold transition-all duration-200 ${
                      active
                        ? "bg-[#10243A] text-[#C8A96B] dark:bg-[#C8A96B] dark:text-[#10243A] shadow-sm"
                        : "text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white hover:bg-[#F7F4EC] dark:hover:bg-[#0B1C2B]"
                    }`}
                  >
                    {name}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-4">
              <SkeletonBlock className="aspect-[16/10] w-full rounded-[10px]" />
              <div className="grid grid-cols-2 gap-3">
                <SkeletonBlock className="h-16 rounded-[8px]" />
                <SkeletonBlock className="h-16 rounded-[8px]" />
              </div>
            </div>
            <div className="lg:col-span-7 rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-6 space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
                <SkeletonBlock className="h-7 w-56" />
                <SkeletonBlock className="h-9 w-48 rounded-[8px]" />
              </div>
              <div className="space-y-3">
                {[1, 2, 3, 4].map((row) => (
                  <SkeletonBlock key={row} className="h-12 w-full rounded-[8px]" />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Framed Showcase Photo + Key Metrics */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-4 sm:p-5 space-y-4">
                {imageHref && (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="group block w-full rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] p-2 transition-all duration-300 cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] w-full rounded-[7px] overflow-hidden bg-[#10243A]">
                      <Image
                        src={imageHref}
                        alt={title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <span className="mt-2.5 flex items-center justify-between text-[11px] font-nav font-semibold text-[#687887] dark:text-[#94A3B8] group-hover:text-[#10243A] dark:group-hover:text-[#C8A96B] px-1 transition-colors">
                      <span>View Full Photograph</span>
                      <MagnifyingGlassPlusIcon className="w-4 h-4 text-[#C8A96B]" />
                    </span>
                  </button>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[10px] bg-[#10243A] dark:bg-[#0B1C2B] p-4 text-white">
                    <span className="font-nav text-[10px] uppercase tracking-[0.16em] text-[#C8A96B] block">
                      {isSport ? "Competitions" : "Recorded Events"}
                    </span>
                    <div className="font-serif text-2xl font-bold text-white mt-0.5">
                      {info.length}
                    </div>
                  </div>
                  <div className="rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-4">
                    <span className="font-nav text-[10px] uppercase tracking-[0.16em] text-[#B59454] block">
                      Latest Record
                    </span>
                    <div className="font-serif text-base sm:text-lg font-bold text-[#10243A] dark:text-white mt-1 truncate">
                      {info[0]?.date ? formatDate(info[0].date) : "Updated"}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Competitions / Events Table */}
            <div className="lg:col-span-7">
              <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
                  <div>
                    <span className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                      {isSport ? "Tournament Archive" : "Activity Log"}
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#10243A] dark:text-white mt-0.5">
                      {isSport
                        ? `${title} Competitions & Results`
                        : `${title} Events & Reports`}
                    </h2>
                  </div>

                  {info.length > 0 && (
                    <div className="relative w-full sm:w-56">
                      <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={
                          isSport ? "Search competition..." : "Search event..."
                        }
                        aria-label="Filter records"
                        className="w-full pl-9 pr-3 py-1.5 rounded-[8px] text-sm bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
                      />
                    </div>
                  )}
                </div>

                {info.length === 0 ? (
                  <div className="py-12 text-center space-y-2.5">
                    <TrophyIcon className="w-9 h-9 text-[#C8A96B] mx-auto" />
                    <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                      No Records Uploaded Yet
                    </h3>
                    <p className="text-sm text-[#687887] dark:text-[#CBD5E1] max-w-sm mx-auto">
                      {isSport
                        ? `Upcoming tournaments and competition reports for ${title} will be updated here soon.`
                        : `Upcoming activity highlights and reports for ${title} will be updated here soon.`}
                    </p>
                  </div>
                ) : filteredInfo.length === 0 ? (
                  <div className="py-10 text-center space-y-3">
                    <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                      No records match &ldquo;{searchQuery}&rdquo;.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold cursor-pointer"
                    >
                      Clear Filter
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D]">
                    <table className="min-w-full text-sm border-collapse">
                      <thead className="bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs uppercase tracking-wider">
                        <tr className="border-b border-[#C8A96B]/40">
                          <th className="text-left px-5 py-3.5 font-semibold w-36">
                            Date
                          </th>
                          <th className="text-left px-5 py-3.5 font-semibold">
                            {isSport ? "Name of the Competition" : "Event Name"}
                          </th>
                          <th className="text-right px-5 py-3.5 font-semibold w-44">
                            Details
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
                        {filteredInfo.map((row, idx) => {
                          const rowKey = row.$id || `${idx}`;
                          const isOpening = openingId === rowKey;
                          const label = row.competitionName || row.eventName;
                          return (
                            <tr
                              key={rowKey}
                              className="text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC]/70 dark:hover:bg-[#0B1C2B]/70 transition-colors"
                            >
                              <td className="px-5 py-4 whitespace-nowrap">
                                <span className="inline-flex items-center gap-1.5 text-xs font-nav font-medium text-[#687887] dark:text-[#CBD5E1]">
                                  <CalendarDaysIcon className="w-3.5 h-3.5 text-[#C8A96B] shrink-0" />
                                  {formatDate(row.date)}
                                </span>
                              </td>
                              <td className="px-5 py-4 font-semibold text-[#10243A] dark:text-white">
                                {label}
                              </td>
                              <td className="px-5 py-4 text-right whitespace-nowrap">
                                <button
                                  type="button"
                                  disabled={isOpening}
                                  onClick={() =>
                                    handleFilePreview(row.details, rowKey)
                                  }
                                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#C8A96B] text-[#10243A] dark:text-[#C8A96B] hover:bg-[#10243A] hover:text-white dark:hover:bg-[#C8A96B] dark:hover:text-[#10243A] font-nav text-xs font-semibold transition-all duration-200 disabled:opacity-60 cursor-pointer"
                                >
                                  <ArrowDownTrayIcon className="w-4 h-4" />
                                  <span>
                                    {isOpening
                                      ? "Opening..."
                                      : "View Details"}
                                  </span>
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </div>
          </div>
        )}
      </div>

      {/* Photo Lightbox Modal */}
      {lightboxOpen && imageHref && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-[#0B1C2B]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-[12px] bg-white dark:bg-[#10243A] border border-[#C8A96B]/50 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#10243A] border-b border-white/10">
              <h3 className="font-serif text-base sm:text-lg font-semibold text-white truncate">
                {title}
              </h3>
              <button
                type="button"
                aria-label="Close photograph preview"
                onClick={() => setLightboxOpen(false)}
                className="p-1.5 rounded-[8px] text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-[#F7F4EC] dark:bg-[#0B1C2B] flex items-center justify-center max-h-[80vh]">
              <Image
                width={1600}
                height={1200}
                src={imageHref}
                alt={title}
                className="max-h-[72vh] w-auto object-contain rounded-[6px]"
              />
            </div>
          </div>
        </div>
      )}
    </Container>
  );
};

export default ActivityDetailView;
