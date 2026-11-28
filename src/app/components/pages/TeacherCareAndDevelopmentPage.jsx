"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import teacherCareService from "@/appwrite/appwriteTeacherCare";
import pdfUploadService from "@/appwrite/pdfUploadService";
import {
  AcademicCapIcon,
  ArrowDownTrayIcon,
  CalendarDaysIcon,
  DocumentTextIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

const pillars = [
  {
    code: "01",
    title: "Workshops & Seminars",
    desc: "Regular sessions on innovative pedagogy and emotional intelligence.",
  },
  {
    code: "02",
    title: "Mentorship & Feedback",
    desc: "Reflective practice and peer collaboration across departments.",
  },
  {
    code: "03",
    title: "Dedicated Saturdays",
    desc: "Structured professional learning time away from weekly schedules.",
  },
];

const formatDate = (rawDate) => {
  if (!rawDate) return "";
  return rawDate.split("T")[0].split("-").reverse().join("-");
};

const TeacherCareAndDevelopmentPage = () => {
  const [development, setDevelopment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [openingId, setOpeningId] = useState(null);

  useEffect(() => {
    let active = true;
    teacherCareService
      .getTeacherCare()
      .then((data) => {
        if (active && data?.documents) {
          setDevelopment([...data.documents].reverse());
        }
      })
      .catch((error) => {
        console.error("Fail to get Teacher care : ", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleFilePreview = async (id, rowId) => {
    setOpeningId(rowId);
    try {
      const fileDownload = await pdfUploadService.getFileDownload(id);
      const blob = await fetch(fileDownload.href).then((res) => res.blob());
      const url = URL.createObjectURL(blob);
      if (url) {
        window.open(url);
      }
    } catch (error) {
      console.error("Failed to open teacher care document:", error);
    } finally {
      setOpeningId(null);
    }
  };

  const filteredRecords = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return development;
    return development.filter((item) => {
      const displayName = (item.name || "").split(".")[0];
      const displayDate = formatDate(item.date);
      return `${displayName} ${displayDate}`.toLowerCase().includes(query);
    });
  }, [development, searchQuery]);

  return (
    <Container>
      <PageHeader
        eyebrow="Faculty Excellence"
        title="Teacher Care &amp; Development"
        subtitle="Empowering our educators through continuous professional learning, reflective practice, and dedicated Saturday workshops."
      />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
        {/* Philosophy & Campus Frame */}
        <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                  Continuous Professional Learning
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#10243A] dark:text-white mt-1">
                  Nurturing Passionate Educators
                </h2>
                <div className="w-12 h-[2px] bg-[#C8A96B] mt-3" />
              </div>

              <div className="space-y-4 text-sm sm:text-base leading-[1.8] text-[#263445] dark:text-[#E5E0D5]">
                <p>
                  At NKBGS, we understand that the growth of our students is
                  intricately linked to the development of our teachers. Our
                  commitment to teacher care and development is reflected in a
                  robust framework of ongoing professional learning. We
                  regularly organize workshops and seminars that cover a wide
                  range of topics, from innovative teaching strategies to
                  emotional intelligence in the classroom. These sessions not
                  only equip our educators with the latest pedagogical tools
                  but also foster a sense of community among them, encouraging
                  collaboration and the sharing of best practices.
                </p>
                <p>
                  Furthermore, we emphasize the importance of reflective
                  practice, allowing teachers to assess their teaching methods
                  and adapt to the diverse needs of their students. By providing
                  opportunities for mentorship and peer feedback, we ensure that
                  our educators feel supported in their journey of professional
                  growth. Saturdays are dedicated to these development
                  initiatives, creating a structured time for learning and
                  reflection away from the demands of the regular school week.
                </p>
                <p>
                  Ultimately, NKBGS is dedicated to cultivating a culture of
                  excellence, where both teachers and students thrive in an
                  environment that values knowledge, creativity, and continuous
                  improvement. This holistic approach not only enhances the
                  quality of education but also nurtures passionate educators
                  who are truly invested in the success and well-being of their
                  students.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-[12px] overflow-hidden border border-[#E5E0D5] dark:border-[#1E354D] bg-[#F7F4EC] dark:bg-[#0B1C2B] p-2.5">
                <div className="relative h-56 sm:h-64 w-full rounded-[8px] overflow-hidden">
                  <Image
                    src="/images/heroBanner/building.png"
                    alt="N.K. Bagrodia Global School Campus"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="rounded-[12px] bg-[#10243A] dark:bg-[#0B1C2B] border border-[#1E354D] p-6 text-white space-y-4">
                <div className="flex items-center gap-2 text-[#C8A96B]">
                  <AcademicCapIcon className="w-5 h-5" />
                  <span className="font-nav text-xs font-semibold uppercase tracking-[0.16em]">
                    Development Pillars
                  </span>
                </div>
                <div className="space-y-3">
                  {pillars.map((pillar) => (
                    <div
                      key={pillar.code}
                      className="rounded-[8px] bg-white/5 border border-white/10 p-3.5 space-y-1"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-nav text-xs font-bold text-[#C8A96B]">
                          {pillar.code}
                        </span>
                        <h3 className="font-serif text-sm font-bold text-white">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#CBD5E1] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Workshop & Development Documents Archive */}
        <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-5">
            <div>
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                Session Repository
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#10243A] dark:text-white mt-1">
                Training Circulars &amp; Workshop Reports
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              {!loading && (
                <span className="inline-flex items-center justify-center px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                  {development.length}{" "}
                  {development.length === 1 ? "Record" : "Records"}
                </span>
              )}
              <div className="relative w-full sm:w-64">
                <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title or date..."
                  aria-label="Search teacher development records"
                  className="w-full pl-9 pr-4 py-2 rounded-[8px] text-sm bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
                />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D] overflow-hidden">
              <div className="bg-[#10243A] px-6 py-3.5 flex justify-between gap-4">
                <SkeletonBlock darkSurface className="h-4 w-24" />
                <SkeletonBlock darkSurface className="h-4 w-44" />
                <SkeletonBlock darkSurface className="h-4 w-28" />
              </div>
              <div className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
                {[1, 2, 3, 4].map((row) => (
                  <div
                    key={row}
                    className="px-6 py-4 flex items-center justify-between gap-4"
                  >
                    <SkeletonBlock className="h-4 w-24" />
                    <SkeletonBlock className="h-4 w-1/3" />
                    <SkeletonBlock className="h-9 w-36 rounded-[8px]" />
                  </div>
                ))}
              </div>
            </div>
          ) : development.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#687887] dark:text-[#CBD5E1]">
              No teacher development documents uploaded yet.
            </div>
          ) : filteredRecords.length === 0 ? (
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
                  <tr>
                    <th className="px-5 py-3.5 text-left font-semibold w-16 border-b border-[#C8A96B]/40">
                      S. No.
                    </th>
                    <th className="px-5 py-3.5 text-left font-semibold w-40 border-b border-[#C8A96B]/40">
                      Date
                    </th>
                    <th className="px-5 py-3.5 text-left font-semibold border-b border-[#C8A96B]/40">
                      Workshop / Document Title
                    </th>
                    <th className="px-5 py-3.5 text-right font-semibold border-b border-[#C8A96B]/40">
                      Document
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
                  {filteredRecords.map((data, index) => {
                    const rowId = data.$id || `${index}`;
                    const isOpening = openingId === rowId;
                    const title = (data.name || "").split(".")[0];
                    return (
                      <tr
                        key={rowId}
                        className="text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC]/70 dark:hover:bg-[#0B1C2B]/70 transition-colors"
                      >
                        <td className="px-5 py-4 font-nav text-xs font-semibold text-[#687887] dark:text-[#94A3B8]">
                          {String(index + 1).padStart(2, "0")}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5 text-xs font-nav font-medium text-[#687887] dark:text-[#CBD5E1]">
                            <CalendarDaysIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                            {formatDate(data.date)}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <span className="w-9 h-9 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#10243A] dark:text-[#C8A96B] shrink-0">
                              <DocumentTextIcon className="w-4 h-4" />
                            </span>
                            <span className="font-semibold text-[#10243A] dark:text-white">
                              {title}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            disabled={isOpening}
                            onClick={() => handleFilePreview(data.link, rowId)}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#C8A96B] text-[#10243A] dark:text-[#C8A96B] hover:bg-[#10243A] hover:text-white dark:hover:bg-[#C8A96B] dark:hover:text-[#10243A] font-nav text-xs font-semibold transition-all duration-200 disabled:opacity-60 cursor-pointer"
                          >
                            <ArrowDownTrayIcon className="w-4 h-4" />
                            <span>
                              {isOpening ? "Opening PDF..." : "Read & Download"}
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
    </Container>
  );
};

export default TeacherCareAndDevelopmentPage;
