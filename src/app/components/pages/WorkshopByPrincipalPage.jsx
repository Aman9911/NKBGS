"use client";
import BackgroundWithData from "@/app/components/client/BackgroundWithData";
import Container from "@/app/components/client/Container";
import workshopByPrincipalService from "@/appwrite/appwriteWorkshopByPrincipal";
import { AcademicCapIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

const workshopTopics = [
  {
    code: "01",
    title: "Leadership Development",
    desc: "Encouraging students and teachers to become effective leaders in their fields.",
  },
  {
    code: "02",
    title: "Effective Communication",
    desc: "Building skills for clear and confident expression.",
  },
  {
    code: "03",
    title: "Mental Health and Well-being",
    desc: "Promoting strategies for mindfulness, stress management, and overall well-being.",
  },
  {
    code: "04",
    title: "Innovative Teaching Practices",
    desc: "Equipping teachers with modern and creative methods to enhance classroom learning.",
  },
  {
    code: "05",
    title: "Career Guidance",
    desc: "Preparing students for future opportunities with a focus on skill development and goal setting.",
  },
];

const WorkshopByPrincipalPage = () => {
  const [development, setDevelopment] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    workshopByPrincipalService
      .getWorkshopByPrincipal()
      .then((data) => {
        if (active && data?.documents) {
          setDevelopment([...data.documents].reverse());
        }
      })
      .catch((error) => {
        console.error("Failed to fetch Workshop by Principal:", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const content = (
    <div className="space-y-4">
      <p>
        Our principal, with years of experience and a vision for holistic
        education, leads these sessions to inspire and educate. The workshops
        cover a wide range of topics, such as:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
        {workshopTopics.map((topic, index) => (
          <div
            key={topic.code}
            className={`rounded-[10px] bg-[#F7F4EC]/75 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-4 space-y-1.5 ${
              index === workshopTopics.length - 1 ? "sm:col-span-2" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-nav text-xs font-bold text-[#C8A96B]">
                {topic.code}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8A96B]" />
            </div>
            <h3 className="font-serif text-base font-bold text-[#10243A] dark:text-white">
              {topic.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#687887] dark:text-[#CBD5E1] leading-relaxed">
              {topic.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  const aside = (
    <div className="space-y-4">
      <div className="rounded-[12px] bg-[#10243A] dark:bg-[#0B1C2B] border border-[#1E354D] p-6 text-white space-y-4">
        <div className="flex items-center gap-2 text-[#C8A96B]">
          <AcademicCapIcon className="w-5 h-5" />
          <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em]">
            Session Facilitator
          </span>
        </div>
        <div>
          <h3 className="font-serif text-xl font-bold text-white">
            Ms. Jaishree Nawani
          </h3>
          <p className="font-nav text-xs font-semibold uppercase tracking-wider text-[#C8A96B] mt-1">
            Principal, N.K. Bagrodia Global School
          </p>
        </div>
        <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
          Leading curated interactive sessions tailored to the evolving needs of
          students, teachers, and the broader school community.
        </p>
      </div>

      <div className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-3">
        <div className="flex items-center gap-2 text-[#B59454] dark:text-[#C8A96B]">
          <SparklesIcon className="w-4 h-4" />
          <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em]">
            Core Impact
          </span>
        </div>
        <ul className="space-y-2 text-xs sm:text-sm text-[#263445] dark:text-[#CBD5E1]">
          {[
            "Practical knowledge & classroom applicability",
            "Unity, motivation & shared purpose",
            "Holistic student & educator growth",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C8A96B] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <Container>
      <BackgroundWithData
        heading="Workshop by Principal"
        subtitle="Thoughtfully curated leadership, well-being, and pedagogical sessions conducted for students, educators, and our school community."
        sectionEyebrow="Holistic Leadership Series"
        sectionTitle="Vision, Dialogue &amp; Community Growth"
        para1="At NKBGS, we are committed to creating an enriching educational environment where both students and teachers can thrive. One of the key initiatives that sets our school apart is the series of workshops conducted by our principal, Ms. Jaishree Nawani. These workshops are thoughtfully designed to address the evolving needs of our students, teachers, and school community."
        para2={content}
        para3="Through these workshops, the principal not only shares valuable insights but also fosters a sense of unity, motivation, and purpose among participants. Each session is carefully curated to ensure that attendees walk away with practical knowledge and renewed enthusiasm."
        para4="Explore the impactful workshops that have been a cornerstone of our school’s development and see how we strive to make a difference every day."
        aside={aside}
        development={development}
        loading={loading}
      />
    </Container>
  );
};

export default WorkshopByPrincipalPage;
