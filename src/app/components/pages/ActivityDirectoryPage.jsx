"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import SportCard from "@/app/components/SportCard";
import { SkeletonMediaCard } from "@/app/components/ui/Skeleton";
import sportService from "@/appwrite/appwriteSport";
import clubService from "@/appwrite/appwriteClub";
import { MagnifyingGlassIcon, TrophyIcon } from "@heroicons/react/24/outline";

const ActivityDirectoryPage = ({ kind }) => {
  const isSport = kind === "sport";
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let active = true;
    const req = isSport ? sportService.getSport() : clubService.getClub();

    req
      .then((data) => {
        if (active && data?.documents) {
          setItems(data.documents);
        }
      })
      .catch((error) => {
        console.error(`Failed to fetch ${isSport ? "sports" : "clubs"}:`, error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isSport]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return items;
    return items.filter((item) => {
      const name = isSport ? item.sportName : item.clubName;
      return (name || "").toLowerCase().includes(query);
    });
  }, [items, searchQuery, isSport]);

  return (
    <Container>
      <PageHeader
        eyebrow={isSport ? "Athletics & Fitness" : "Beyond Curriculum"}
        title={isSport ? "Sports Academy" : "Student Clubs & Societies"}
        subtitle={
          isSport
            ? "Building teamwork, resilience, discipline, and sporting excellence across disciplines."
            : "Cultivating creativity, leadership, debate, science, and cultural expression."
        }
      />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        {/* Directory Utility Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3.5 py-1.5 rounded-full bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs font-semibold inline-flex items-center gap-1.5 border border-[#C8A96B]/40">
              <TrophyIcon className="w-3.5 h-3.5" />
              <span>
                {loading
                  ? isSport
                    ? "Loading Disciplines..."
                    : "Loading Clubs..."
                  : `${items.length} ${
                      isSport ? "Sports Disciplines" : "Student Clubs"
                    }`}
              </span>
            </span>

            <Link
              href={isSport ? "/clubs" : "/sports"}
              className="px-3.5 py-1.5 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-medium text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white transition-colors"
            >
              {isSport ? "Explore Student Clubs →" : "Explore Sports Academy →"}
            </Link>
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isSport ? "Search discipline..." : "Search club or society..."
              }
              aria-label={isSport ? "Search sports" : "Search clubs"}
              className="w-full pl-9 pr-4 py-1.5 rounded-[8px] text-sm bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, idx) => (
              <SkeletonMediaCard key={idx} aspectClass="aspect-[4/3]" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-12 text-center text-[#687887] dark:text-[#CBD5E1]">
            {isSport
              ? "No sports disciplines published yet."
              : "No clubs published yet."}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
              No matches found for &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredItems.map((item) => {
              const title = isSport ? item.sportName : item.clubName;
              const recordsCount = isSport
                ? item.sportDetailLink?.length || 0
                : item.clubDetailLink?.length || 0;
              const badgeText =
                recordsCount > 0
                  ? `${recordsCount} ${
                      isSport
                        ? recordsCount === 1
                          ? "Tournament"
                          : "Tournaments"
                        : recordsCount === 1
                        ? "Event"
                        : "Events"
                    }`
                  : null;

              return (
                <SportCard
                  key={item.$id}
                  id={item.$id}
                  image={item.image}
                  title={title}
                  path={isSport ? "/sports" : "/clubs"}
                  badgeText={badgeText}
                  ctaText={isSport ? "View Competitions" : "Explore Club"}
                />
              );
            })}
          </div>
        )}
      </div>
    </Container>
  );
};

export default ActivityDirectoryPage;
