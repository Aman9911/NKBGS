"use client";
import Link from "next/link";
import React, { memo, useState } from "react";
import CalendarModal from "./modals/CalendarModal";
import SectionHeader from "@/app/components/ui/SectionHeader";
import { IoArrowForward } from "react-icons/io5";

const carouselItems = [
  {
    id: "ACADEMIC UPDATE",
    title: "Academic Updates",
    svg: "M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10",
    subTitle: "Access syllabus, circulars, and academic schedules",
    link: "/academicUpdate",
  },
  {
    id: "TEACHER CARE & DEVELOPMENT",
    title: "Teacher Care & Development",
    svg: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z",
    subTitle: "Continuous faculty training and professional growth",
    link: "/teacherCareAndDevelopment",
  },
  {
    id: "STUDENT ENRICHMENT PROGRAME",
    title: "Student Enrichment Program",
    svg: "M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342",
    subTitle: "Skill-building workshops and holistic mentorship",
    link: "/studentEnrichmentPrograme",
  },
  {
    id: "ATL CORNER",
    title: "ATL Corner",
    svg: "M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z",
    subTitle: "Atal Tinkering Lab innovations and STEM projects",
    link: "/atlCorner",
  },
  {
    id: "NATIONAL AND INTERNATIONAL DAYS",
    title: "National & International Days",
    svg: "M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418",
    subTitle: "Celebrations, awareness drives, and cultural events",
    link: "/nationalAndInternationalDays",
  },
  {
    id: "COMMUNITY OUTREACH PROGRAM",
    title: "Community Outreach Program",
    svg: "M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z",
    subTitle: "Social responsibility and community initiatives",
    link: "/communityOutreachProgram",
  },
  {
    id: "E-Newsletter",
    title: "E-Newsletter",
    svg: "M 2 3 L 2 18 C 2 19.64497 3.3550302 21 5 21 L 19 21 C 20.64497 21 22 19.64497 22 18 L 22 7 L 20 7 L 20 18 C 20 18.56503 19.56503 19 19 19 C 18.43497 19 18 18.56503 18 18 L 18 3 L 2 3 z M 4 5 L 16 5 L 16 18 C 16 18.388348 16.278986 18.657986 16.416016 19 L 5 19 C 4.4349698 19 4 18.56503 4 18 L 4 5 z M 6 7 L 6 10 L 14 10 L 14 7 L 6 7 z M 6 12 L 6 14 L 14 14 L 14 12 L 6 12 z M 6 16 L 6 18 L 14 18 L 14 16 L 6 16 z",
    subTitle: "Monthly stories, highlights, and achievements",
    link: "/eNewsLetter",
  },
  {
    id: "Calendar",
    title: "Academic Calendar",
    svg: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z",
    subTitle: "View month-by-month holidays and term dates",
  },
  {
    id: "CAMPUS HAPPENING",
    title: "Campus Happenings",
    svg: "M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21",
    subTitle: "Explore latest activities and events across campus",
    link: "/campusHappening",
  },
];

const Carousel = () => {
  const [toggle, setToggle] = useState(false);

  const cardInner = (item) => (
    <div className="h-full flex flex-col justify-between p-6 rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.05)] hover:border-[#C8A96B] transition-all duration-[250ms] hover:-translate-y-1 text-left">
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="w-11 h-11 rounded-[10px] bg-[#10243A] dark:bg-[#0B1C2B] border border-[#C8A96B]/40 text-[#C8A96B] flex items-center justify-center transition-colors duration-[250ms] group-hover:bg-[#C8A96B] group-hover:text-[#10243A]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.6"
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={item.svg}
              />
            </svg>
          </div>
          <span className="w-8 h-8 rounded-full border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#687887] dark:text-[#C8A96B] group-hover:border-[#C8A96B] group-hover:text-[#C8A96B] transition-colors duration-[250ms]">
            <IoArrowForward className="w-3.5 h-3.5 transition-transform duration-[250ms] group-hover:translate-x-0.5" />
          </span>
        </div>

        <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#10243A] dark:text-white group-hover:text-[#C8A96B] transition-colors duration-[250ms] mb-2">
          {item.title}
        </h3>
        <div className="w-7 h-[1.5px] bg-[#C8A96B] mb-2.5" />
        <p className="text-sm text-[#687887] dark:text-[#CBD5E1] leading-relaxed">
          {item.subTitle}
        </p>
      </div>
    </div>
  );

  return (
    <div className="w-full">
      <CalendarModal toggle={toggle} setToggle={setToggle} />

      <SectionHeader
        eyebrow="Why Choose NKBGS"
        title="Pillars of Excellence &amp; Campus Portals"
        subtitle="Dedicated faculty mentorship, innovation labs, community engagement, and transparent parent resources under one roof."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {carouselItems.map((item) => (
          <div key={item.id} data-aos="fade-up" className="group h-full">
            {item.link ? (
              <Link href={item.link} className="block h-full">
                {cardInner(item)}
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setToggle(true)}
                className="block w-full h-full cursor-pointer"
              >
                {cardInner(item)}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(Carousel);
