"use client";
import React, { useEffect, useState } from "react";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import eventsService from "@/appwrite/appwriteEvents";
import pdfUploadService from "@/appwrite/pdfUploadService";
import Image from "next/image";

const EventsPage = () => {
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
        console.error("Failed to fetch events:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleFilePreview = async (id) => {
    try {
      const fileDownload = await pdfUploadService.getFileDownload(id);
      const blob = await fetch(fileDownload.href).then((res) => res.blob());
      const url = URL.createObjectURL(blob);
      if (url) {
        window.open(url);
      }
    } catch (error) {
      throw new Error("Sorry there is some issue in network", error);
    }
  };

  return (
    <Container>
      <PageHeader
        eyebrow="School Chronicle"
        title="News &amp; Upcoming Events"
        subtitle="Stay informed with upcoming programmes, circulars, and campus announcements."
      />
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] bg-white dark:bg-[#10243A] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10">
          <div className="text-center mb-8">
            <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              School Chronicle
            </span>
            <h1 className="font-serif text-2xl sm:text-4xl font-semibold text-[#10243A] dark:text-white mt-1.5">
              News &amp; Upcoming Events
            </h1>
            <div className="w-12 h-[2px] bg-[#C8A96B] mx-auto mt-3" />
          </div>

          <div className="space-y-4">
            {loading
              ? Array.from({ length: 5 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-4 p-4 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D]"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <SkeletonBlock className="h-9 w-[92px] shrink-0" />
                      <SkeletonBlock className="h-4 w-2/3" />
                    </div>
                    <SkeletonBlock className="h-9 w-9 shrink-0" />
                  </div>
                ))
              : events.map((event) => (
                  <div
                    className="flex items-center justify-between gap-4 p-4 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] transition-colors duration-[250ms]"
                    key={event.$id}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="shrink-0 min-w-[92px] px-3 py-2 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/50 text-[#C8A96B] font-nav text-xs font-semibold text-center">
                        {event.date}
                      </span>
                      <p className="text-left text-sm sm:text-base font-medium text-[#263445] dark:text-white">
                        {event.title}
                      </p>
                    </div>
                    {event.file && (
                      <Image
                        height={40}
                        width={40}
                        src="/images/PDF.png"
                        alt="pdf"
                        onClick={() => handleFilePreview(event.file)}
                        className="h-9 w-9 shrink-0 cursor-pointer hover:-translate-y-0.5 transition-transform"
                      />
                    )}
                  </div>
                ))}
          </div>
        </div>
      </div>
    </Container>
  );
};

export default EventsPage;
