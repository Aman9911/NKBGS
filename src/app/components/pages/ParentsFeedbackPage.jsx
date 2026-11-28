"use client";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import LuxuryButton from "@/app/components/ui/LuxuryButton";
import Modal from "@/app/components/client/modals/Modal";
import Image from "next/image";
import React, { useState } from "react";
import feedback1 from "../../../../public/feedback/feedback1.jpg";
import feedback2 from "../../../../public/feedback/feedback2.jpg";
import { IoExpandOutline, IoPlayCircleOutline } from "react-icons/io5";

const PARENT_HIGHLIGHTS = [
  {
    quote:
      "The warmth, personal attention, and moral grounding our child receives from teachers every day makes NKBGS feel like a second home.",
    author: "Parent — Primary Wing",
    tag: "Holistic Care",
  },
  {
    quote:
      "Cultural assemblies, interactive smart classes, and regular teacher communication keep students confident, expressive, and joyful.",
    author: "Parent — Middle School",
    tag: "Communication",
  },
  {
    quote:
      "We deeply appreciate the faculty's dedication in nurturing both academic excellence and compassionate character in every learner.",
    author: "Parent — Senior Wing",
    tag: "Academic Mentorship",
  },
];

const ParentsFeedbackPage = () => {
  const [previewImage, setPreviewImage] = useState(null);

  return (
    <Container>
      <Modal
        isOpen={Boolean(previewImage)}
        onClose={() => setPreviewImage(null)}
        classname="md:w-4/5 lg:w-3/5 max-w-3xl"
        body={
          previewImage && (
            <div className="w-full space-y-3">
              <h3 className="font-serif text-xl font-semibold text-[#10243A] dark:text-white pr-8">
                {previewImage.title}
              </h3>
              <div className="relative w-full max-h-[75vh] overflow-hidden rounded-[8px] border border-[#E5E0D5] dark:border-[#1E354D]">
                <Image
                  src={previewImage.src}
                  alt={previewImage.title}
                  width={1200}
                  height={1200}
                  className="w-full max-h-[75vh] object-contain bg-[#F7F4EC] dark:bg-[#0B1C2B]"
                />
              </div>
            </div>
          )
        }
      />

      <PageHeader
        eyebrow="Community Voices"
        title="Parent's Feedback &amp; Appreciation"
        subtitle="Heartfelt notes of gratitude, reflections, and cherished assembly moments shared by our parent community."
      />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
        {/* Top Parent Voices Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PARENT_HIGHLIGHTS.map((item) => (
            <article
              key={item.author}
              className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.05)] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                    {item.tag}
                  </span>
                  <span className="text-[#C8A96B] text-xs tracking-widest">
                    {"★★★★★"}
                  </span>
                </div>
                <p className="text-sm leading-[1.75] text-[#263445] dark:text-[#E5E0D5]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E5E0D5] dark:border-[#1E354D]">
                <p className="font-serif text-base font-semibold text-[#10243A] dark:text-white">
                  {item.author}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Section 1: Handwritten Letter Showcase */}
        <article className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  setPreviewImage({
                    src: feedback1,
                    title: "Words of Appreciation by Parents",
                  })
                }
                className="group w-full p-2.5 rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] transition-colors duration-[250ms] text-left cursor-pointer"
              >
                <div className="relative aspect-[4/4] w-full overflow-hidden rounded-[8px] bg-white">
                  <Image
                    src={feedback1}
                    alt="Words of Appreciation by Parents"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-2.5 px-1 flex items-center justify-between">
                  <span className="font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                    Parent Appreciation Note
                  </span>
                  <span className="inline-flex items-center gap-1 font-nav text-xs font-semibold text-[#C8A96B]">
                    <IoExpandOutline className="w-3.5 h-3.5" />
                    Enlarge
                  </span>
                </div>
              </button>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="h-[1px] w-7 bg-[#C8A96B]" />
                  <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                    Parent Letters
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-white">
                  Words of Appreciation by Parents
                </h2>
                <div className="w-12 h-[2px] bg-[#C8A96B] mt-3" />
              </div>

              <blockquote className="p-5 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border-l-4 border-[#C8A96B] text-sm sm:text-base italic text-[#263445] dark:text-[#E5E0D5] leading-[1.8]">
                &ldquo;The bond between teachers and students at NKBGS leaves a
                lasting imprint—parents consistently share their gratitude for
                the care, patience, and encouragement their children receive
                every day.&rdquo;
              </blockquote>

              <p className="text-sm sm:text-base leading-[1.8] text-[#687887] dark:text-[#CBD5E1]">
                Click the letter on the left to view the full handwritten note
                shared with our faculty. Strong parent-school trust remains the
                cornerstone of our learning community.
              </p>

              <LuxuryButton
                variant="secondary"
                onClick={() =>
                  setPreviewImage({
                    src: feedback1,
                    title: "Words of Appreciation by Parents",
                  })
                }
              >
                <IoExpandOutline className="w-4 h-4" />
                Read Full Letter
              </LuxuryButton>
            </div>
          </div>
        </article>

        {/* Section 2: Assembly Basant Panchami Video + Feedback */}
        <article className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-5 mb-7 border-b border-[#E5E0D5] dark:border-[#1E354D]">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-[1px] w-7 bg-[#C8A96B]" />
                <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                  Special Assembly &amp; Reflection
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-white">
                Assembly: Basant Panchami
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/50 font-nav text-xs font-semibold text-[#C8A96B]">
              <IoPlayCircleOutline className="w-4 h-4" />
              Video &amp; Parent Note
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="p-2 rounded-[12px] bg-[#10243A] border border-[#C8A96B]/40">
                <iframe
                  src="https://www.youtube.com/embed/r4C7RAZ9X_8"
                  title="Assembly: Basant Panchami"
                  allowFullScreen
                  className="w-full aspect-video rounded-[8px]"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  setPreviewImage({
                    src: feedback2,
                    title: "Assembly: Basant Panchami — Parent Feedback",
                  })
                }
                className="group w-full p-2.5 rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] transition-colors duration-[250ms] text-left cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-white">
                  <Image
                    src={feedback2}
                    alt="Assembly: Basant Panchami Parent Feedback"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-2.5 px-1 flex items-center justify-between">
                  <span className="font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                    Parent Reflection Note
                  </span>
                  <span className="inline-flex items-center gap-1 font-nav text-xs font-semibold text-[#C8A96B]">
                    <IoExpandOutline className="w-3.5 h-3.5" />
                    Enlarge
                  </span>
                </div>
              </button>
            </div>
          </div>
        </article>

        {/* Bottom CTA */}
        <div className="rounded-[12px] bg-[#10243A] border border-[#C8A96B]/40 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              We Value Your Voice
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-white mt-1">
              Share Your Experience With NKBGS
            </h2>
            <p className="text-sm text-[#E5E0D5]/80 mt-1">
              Have feedback or an inquiry for our school leadership? Reach out directly to our team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <LuxuryButton href="/contactUs" variant="primary">
              Send Feedback
            </LuxuryButton>
            <LuxuryButton href="/admissionEnquiry" variant="secondaryDark">
              Admission Enquiry
            </LuxuryButton>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ParentsFeedbackPage;
