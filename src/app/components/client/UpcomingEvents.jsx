"use client";
import eventsService from "@/appwrite/appwriteEvents";
import Link from "next/link";
import React, { memo, useEffect, useState } from "react";
import LuxuryButton from "@/app/components/ui/LuxuryButton";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import { IoArrowForward, IoCalendarOutline } from "react-icons/io5";

const UpcomingEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    eventsService
      .getEvents()
      .then((event) => {
        if (event?.documents) {
          setEvents(event.documents);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch upcoming events:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div
      data-aos="fade-up"
      className="flex flex-col rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] overflow-hidden"
    >
      {/* Royal Navy Header */}
      <div className="px-6 py-5 bg-[#10243A] border-b border-[#C8A96B]/40 text-white flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-[8px] border border-[#C8A96B]/50 bg-[#0B1C2B] text-[#C8A96B] flex items-center justify-center">
            <IoCalendarOutline className="w-5 h-5" />
          </span>
          <div>
            <h3 className="font-serif text-xl font-semibold text-white leading-tight">
              News &amp; Upcoming Events
            </h3>
            <p className="text-xs text-[#E5E0D5]/80 mt-0.5">
              Official campus notices, schedules &amp; highlights
            </p>
          </div>
        </div>

        <LuxuryButton href="/events" variant="secondaryDark" className="py-2 px-4 text-xs">
          View All Events
          <IoArrowForward className="w-3.5 h-3.5" />
        </LuxuryButton>
      </div>

      {/* Events List */}
      <div className="p-6">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 p-4 rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B]/80 border border-[#E5E0D5] dark:border-[#1E354D]"
              >
                <SkeletonBlock className="h-10 w-[84px] shrink-0" />
                <div className="flex-1 space-y-2">
                  <SkeletonBlock className="h-4 w-4/5" />
                  <SkeletonBlock className="h-3.5 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : events.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[420px] overflow-y-auto pr-1">
            {events.map((event) => (
              <Link
                key={event.$id}
                href="/events"
                className="group flex items-center gap-4 p-4 rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B]/80 border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] transition-all duration-[250ms]"
              >
                <div className="shrink-0 min-w-[84px] px-3 py-2 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/50 text-[#C8A96B] text-center">
                  <span className="block font-nav text-xs font-semibold leading-tight">
                    {event.date}
                  </span>
                </div>
                <p className="flex-1 text-sm font-medium text-[#263445] dark:text-white group-hover:text-[#10243A] dark:group-hover:text-[#C8A96B] line-clamp-2 transition-colors">
                  {event.title}
                </p>
                <IoArrowForward className="w-4 h-4 shrink-0 text-[#8A96A3] group-hover:text-[#C8A96B] group-hover:translate-x-0.5 transition-all duration-[250ms]" />
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <div className="w-12 h-12 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#C8A96B] flex items-center justify-center mx-auto mb-3">
              <IoCalendarOutline className="w-6 h-6" />
            </div>
            <p className="font-serif text-lg font-semibold text-[#10243A] dark:text-white">
              No upcoming events posted at the moment
            </p>
            <p className="text-sm text-[#687887] dark:text-[#8A96A3] mt-1">
              Visit the Events archive to view recent campus celebrations and schedules.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(UpcomingEvents);
