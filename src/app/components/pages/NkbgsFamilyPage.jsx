"use client";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import nkbgsFamilyService from "@/appwrite/appwriteNkbgsFamily";
import imageUploadService from "@/appwrite/imageUploadService";
import {
  AcademicCapIcon,
  BuildingLibraryIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
  MagnifyingGlassPlusIcon,
  SparklesIcon,
  UserGroupIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";

const departmentPriority = [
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

const groupAndSortDepartments = (documents) => {
  const grouped = documents.reduce((acc, item) => {
    const dept = item.department || "Faculty";
    if (!acc[dept]) acc[dept] = [];
    acc[dept].push(item);
    return acc;
  }, {});

  return Object.entries(grouped).sort(([deptA], [deptB]) => {
    const indexA = departmentPriority.indexOf(deptA);
    const indexB = departmentPriority.indexOf(deptB);
    return (
      (indexA === -1 ? Infinity : indexA) -
      (indexB === -1 ? Infinity : indexB)
    );
  });
};

const NkbgsFamilyPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeMember, setActiveMember] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setFetchError(false);

    nkbgsFamilyService
      .getNkbgsFamily()
      .then((data) => {
        if (!active) return;
        setMembers(data?.documents || []);
      })
      .catch((error) => {
        console.error("Failed to fetch NKBGS Family data:", error);
        if (active) setFetchError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadTick]);

  const allDepartments = useMemo(() => {
    const grouped = groupAndSortDepartments(members);
    return grouped.map(([dept]) => dept);
  }, [members]);

  const filteredDepartments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = members.filter((item) => {
      const dept = item.department || "Faculty";
      if (selectedDepartment !== "All" && dept !== selectedDepartment) {
        return false;
      }
      if (!query) return true;
      return `${item.name || ""} ${item.designation || ""} ${
        item.qualification || ""
      } ${dept}`
        .toLowerCase()
        .includes(query);
    });
    return groupAndSortDepartments(filtered);
  }, [members, selectedDepartment, searchQuery]);

  const flatVisibleMembers = useMemo(
    () => filteredDepartments.flatMap(([, items]) => items),
    [filteredDepartments]
  );

  const activeIndex = useMemo(() => {
    if (!activeMember) return -1;
    return flatVisibleMembers.findIndex((m) => m.$id === activeMember.$id);
  }, [activeMember, flatVisibleMembers]);

  const closeModal = useCallback(() => setActiveMember(null), []);

  const showPrev = useCallback(() => {
    if (flatVisibleMembers.length <= 1 || activeIndex === -1) return;
    const prevIdx =
      (activeIndex - 1 + flatVisibleMembers.length) % flatVisibleMembers.length;
    setActiveMember(flatVisibleMembers[prevIdx]);
  }, [activeIndex, flatVisibleMembers]);

  const showNext = useCallback(() => {
    if (flatVisibleMembers.length <= 1 || activeIndex === -1) return;
    const nextIdx = (activeIndex + 1) % flatVisibleMembers.length;
    setActiveMember(flatVisibleMembers[nextIdx]);
  }, [activeIndex, flatVisibleMembers]);

  useEffect(() => {
    if (!activeMember) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeModal();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeMember, closeModal, showPrev, showNext]);

  const resetFilters = () => {
    setSelectedDepartment("All");
    setSearchQuery("");
  };

  return (
    <Container>
      <PageHeader
        eyebrow="Leadership &amp; Faculty"
        title="NKBGS Family"
        subtitle="Dedicated educators, department heads, and mentors guiding every learner."
      />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
        {loading ? (
          <div className="space-y-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
              <div className="flex items-center gap-2">
                <SkeletonBlock className="h-8 w-36 rounded-full" />
                <SkeletonBlock className="h-8 w-32 rounded-full" />
              </div>
              <SkeletonBlock className="h-9 w-full sm:w-64 rounded-[8px]" />
            </div>

            <div className="max-w-3xl mx-auto rounded-[14px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <SkeletonBlock className="sm:col-span-5 aspect-square w-full rounded-[10px]" />
              <div className="sm:col-span-7 space-y-3">
                <SkeletonBlock className="h-3.5 w-32" />
                <SkeletonBlock className="h-7 w-2/3" />
                <SkeletonBlock className="h-4 w-1/3" />
                <SkeletonBlock className="h-4 w-full mt-3" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] overflow-hidden"
                >
                  <div className="p-2.5 bg-[#F7F4EC] dark:bg-[#0B1C2B]">
                    <SkeletonBlock className="aspect-square w-full rounded-[8px]" />
                  </div>
                  <div className="p-4 space-y-2 flex flex-col items-center">
                    <SkeletonBlock className="h-5 w-3/4" />
                    <SkeletonBlock className="h-3.5 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : fetchError ? (
          <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-12 text-center space-y-4">
            <UserGroupIcon className="w-9 h-9 text-[#C8A96B] mx-auto" />
            <div className="space-y-1">
              <h2 className="font-serif text-xl font-semibold text-[#10243A] dark:text-white">
                Unable to Load Faculty Directory
              </h2>
              <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                There was a network issue loading the NKBGS Family profiles.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setReloadTick((tick) => tick + 1)}
              className="px-5 py-2.5 rounded-[8px] bg-[#10243A] text-[#C8A96B] border border-[#C8A96B]/50 hover:bg-[#C8A96B] hover:text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : members.length === 0 ? (
          <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-12 text-center space-y-2.5">
            <SparklesIcon className="w-9 h-9 text-[#C8A96B] mx-auto" />
            <h2 className="font-serif text-xl font-semibold text-[#10243A] dark:text-white">
              Faculty Directory Coming Soon
            </h2>
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              Educator and leadership profiles will appear here once configured.
            </p>
          </div>
        ) : (
          <>
            {/* Directory Utility & Filter Toolbar */}
            <div className="space-y-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs font-semibold inline-flex items-center gap-1.5 border border-[#C8A96B]/40">
                    <UserGroupIcon className="w-3.5 h-3.5" />
                    <span>
                      {members.length}{" "}
                      {members.length === 1 ? "Member" : "Members"}
                    </span>
                  </span>

                  {allDepartments.length > 1 && (
                    <span className="px-3.5 py-1.5 rounded-full bg-white dark:bg-[#10243A] text-[#263445] dark:text-[#CBD5E1] font-nav text-xs font-medium inline-flex items-center gap-1.5 border border-[#E5E0D5] dark:border-[#1E354D]">
                      <BuildingLibraryIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                      <span>{allDepartments.length} Departments</span>
                    </span>
                  )}
                </div>

                {(members.length > 1 || searchQuery) && (
                  <div className="relative w-full md:w-72 shrink-0">
                    <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name, role, or department..."
                      aria-label="Search NKBGS faculty and leadership"
                      className="w-full pl-9 pr-8 py-1.5 rounded-[8px] text-sm bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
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
              </div>

              {allDepartments.length > 1 && (
                <div
                  role="group"
                  aria-label="Filter by department"
                  className="flex flex-wrap items-center gap-1.5 pt-1"
                >
                  {["All", ...allDepartments].map((dept) => {
                    const isActive = selectedDepartment === dept;
                    return (
                      <button
                        key={dept}
                        type="button"
                        onClick={() => setSelectedDepartment(dept)}
                        className={`px-3 py-1.5 rounded-full font-nav text-xs font-semibold transition-all duration-200 cursor-pointer ${
                          isActive
                            ? "bg-[#C8A96B] text-[#10243A] shadow-sm"
                            : "bg-white dark:bg-[#10243A] text-[#687887] dark:text-[#CBD5E1] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] hover:text-[#10243A] dark:hover:text-white"
                        }`}
                      >
                        {dept === "All"
                          ? "All Departments"
                          : dept === "Management"
                          ? "Leadership"
                          : dept}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {filteredDepartments.length === 0 ? (
              <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
                  No faculty members match your current filter.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-12">
                {filteredDepartments.map(([department, items]) => {
                  const isManagement = department === "Management";

                  if (isManagement) {
                    const isSingleLeader = items.length === 1;
                    return (
                      <section key={department} className="space-y-6">
                        <div className="text-center space-y-1.5">
                          <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                            Institutional Governance
                          </span>
                          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#10243A] dark:text-white">
                            School Leadership
                          </h2>
                          <div className="w-12 h-[2px] bg-[#C8A96B] mx-auto mt-2" />
                        </div>

                        {isSingleLeader ? (
                          (() => {
                            const leader = items[0];
                            const imageUrl = leader.file
                              ? imageUploadService.getPreview(leader.file).href
                              : null;

                            return (
                              <article className="max-w-3xl mx-auto rounded-[16px] overflow-hidden bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_10px_32px_rgba(16,36,58,0.08)] hover:border-[#C8A96B] transition-all duration-[250ms] grid grid-cols-1 sm:grid-cols-12 items-stretch">
                                {imageUrl && (
                                  <button
                                    type="button"
                                    onClick={() => setActiveMember(leader)}
                                    aria-label={`View portrait of ${leader.name}`}
                                    className="group relative sm:col-span-5 p-3.5 bg-[#F7F4EC] dark:bg-[#0B1C2B] border-b sm:border-b-0 sm:border-r border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96B]"
                                  >
                                    <div className="relative w-full aspect-[4/4] rounded-[10px] overflow-hidden bg-[#10243A] shadow-sm">
                                      <Image
                                        fill
                                        sizes="(max-width: 640px) 100vw, 320px"
                                        src={imageUrl}
                                        alt={leader.name}
                                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                                      />
                                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#10243A]/85 text-[#C8A96B] border border-[#C8A96B]/40 font-nav text-[11px] font-semibold backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                        <MagnifyingGlassPlusIcon className="w-3.5 h-3.5" />
                                        <span>View</span>
                                      </span>
                                    </div>
                                  </button>
                                )}

                                <div
                                  className={`p-6 sm:p-8 flex flex-col justify-center ${
                                    imageUrl ? "sm:col-span-7" : "sm:col-span-12"
                                  }`}
                                >
                                  <span className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#C8A96B]/50 font-nav text-[11px] font-bold uppercase tracking-[0.16em] text-[#B59454] dark:text-[#C8A96B]">
                                    <SparklesIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                                    <span>{leader.designation}</span>
                                  </span>

                                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#10243A] dark:text-white mt-3 leading-snug">
                                    {leader.name}
                                  </h3>

                                  <div className="w-12 h-[2px] bg-[#C8A96B] my-4" />

                                  {leader.qualification && (
                                    <p className="inline-flex items-center gap-2 text-sm text-[#263445] dark:text-[#E5E0D5] font-medium mb-3">
                                      <AcademicCapIcon className="w-4 h-4 text-[#C8A96B] shrink-0" />
                                      <span>{leader.qualification}</span>
                                    </p>
                                  )}

                                  <p className="text-sm text-[#687887] dark:text-[#CBD5E1] leading-relaxed">
                                    N.K. Bagrodia Global School · Sector-17,
                                    Dwarka, New Delhi
                                  </p>
                                </div>
                              </article>
                            );
                          })()
                        ) : (
                          <div
                            className={`grid gap-6 mx-auto ${
                              items.length === 2
                                ? "grid-cols-1 sm:grid-cols-2 max-w-2xl"
                                : items.length === 3
                                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl"
                                : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                            }`}
                          >
                            {items.map((item) => (
                              <FacultyCard
                                key={item.$id}
                                item={item}
                                showQualification={Boolean(item.qualification)}
                                onSelect={setActiveMember}
                              />
                            ))}
                          </div>
                        )}
                      </section>
                    );
                  }

                  return (
                    <section key={department} className="space-y-6">
                      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-3.5">
                        <div>
                          <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                            Academic &amp; Co-Curricular Wing
                          </span>
                          <h2 className="font-serif text-2xl font-bold text-[#10243A] dark:text-white mt-0.5">
                            {department} Department
                          </h2>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#687887] dark:text-[#CBD5E1]">
                          {items.length}{" "}
                          {items.length === 1 ? "Educator" : "Educators"}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {items.map((item) => (
                          <FacultyCard
                            key={item.$id}
                            item={item}
                            showQualification={Boolean(item.qualification)}
                            onSelect={setActiveMember}
                          />
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Faculty Profile & Portrait Lightbox */}
      {activeMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeMember.name}
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-[#0B1C2B]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-xl w-full rounded-[14px] bg-white dark:bg-[#10243A] border border-[#C8A96B]/50 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#10243A] border-b border-white/10">
              <div className="min-w-0">
                <span className="block font-nav text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                  {activeMember.department === "Management"
                    ? "School Leadership"
                    : `${activeMember.department} Department`}
                </span>
                <h3 className="font-serif text-base sm:text-lg font-semibold text-white truncate">
                  {activeMember.name}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {flatVisibleMembers.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous member"
                      onClick={showPrev}
                      className="p-1.5 rounded-[8px] text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronLeftIcon className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next member"
                      onClick={showNext}
                      className="p-1.5 rounded-[8px] text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronRightIcon className="w-5 h-5" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  aria-label="Close profile preview"
                  onClick={closeModal}
                  className="p-1.5 rounded-[8px] text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

            {activeMember.file && (
              <div className="p-5 bg-[#F7F4EC] dark:bg-[#0B1C2B] flex items-center justify-center border-b border-[#E5E0D5] dark:border-[#1E354D]">
                <Image
                  width={900}
                  height={900}
                  src={imageUploadService.getPreview(activeMember.file).href}
                  alt={activeMember.name}
                  className="max-h-[55vh] w-auto object-contain rounded-[10px] shadow-sm"
                />
              </div>
            )}

            <div className="p-6 text-center space-y-2">
              <h4 className="font-serif text-2xl font-bold text-[#10243A] dark:text-white">
                {activeMember.name}
              </h4>
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-[#B59454] dark:text-[#C8A96B]">
                {activeMember.designation}
              </p>
              {activeMember.qualification && (
                <p className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-xs font-medium text-[#687887] dark:text-[#CBD5E1] mt-1">
                  <AcademicCapIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                  <span>{activeMember.qualification}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </Container>
  );
};

const FacultyCard = ({ item, showQualification, onSelect }) => {
  const imageUrl = item.file
    ? imageUploadService.getPreview(item.file).href
    : null;

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] hover:shadow-[0_14px_32px_rgba(16,36,58,0.12)] hover:border-[#C8A96B] hover:-translate-y-1 transition-all duration-[250ms] overflow-hidden flex flex-col text-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96B]"
    >
      <div className="w-full p-2.5 bg-[#F7F4EC] dark:bg-[#0B1C2B] border-b border-[#E5E0D5] dark:border-[#1E354D]">
        <div className="aspect-square w-full relative overflow-hidden rounded-[8px] bg-[#10243A]">
          {imageUrl && (
            <Image
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              src={imageUrl}
              alt={item.name}
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
            />
          )}
          <span className="absolute bottom-2 right-2 p-1.5 rounded-full bg-[#10243A]/85 text-[#C8A96B] border border-[#C8A96B]/40 opacity-0 group-hover:opacity-100 transition-opacity">
            <MagnifyingGlassPlusIcon className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex-1 w-full flex flex-col items-center">
        <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white leading-snug group-hover:text-[#B59454] dark:group-hover:text-[#C8A96B] transition-colors">
          {item.name}
        </h3>
        <div className="w-8 h-[2px] bg-[#C8A96B] my-2" />
        <p className="font-nav text-xs font-semibold uppercase tracking-[0.12em] text-[#B59454] dark:text-[#C8A96B]">
          {item.designation}
        </p>
        {showQualification && (
          <p className="mt-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[11px] font-medium text-[#687887] dark:text-[#CBD5E1]">
            <AcademicCapIcon className="w-3 h-3 text-[#C8A96B] shrink-0" />
            <span>{item.qualification}</span>
          </p>
        )}
      </div>
    </button>
  );
};

export default NkbgsFamilyPage;
