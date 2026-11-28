"use client";
import BackgroundWithData from "@/app/components/client/BackgroundWithData";
import Container from "@/app/components/client/Container";
import studentEnrichmentService from "@/appwrite/appwriteStudentEnrichment";
import { SparklesIcon, UserGroupIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

const enrichmentPillars = [
  {
    code: "01",
    title: "Workshops & Competitions",
    desc: "Skill-building sessions, cultural festivals, and inter-school platforms to discover talents.",
  },
  {
    code: "02",
    title: "Creative Arts & Sports",
    desc: "Special emphasis on music, drama, and athletics nurturing creativity and teamwork.",
  },
  {
    code: "03",
    title: "Community & Service",
    desc: "Engaging local initiatives that foster empathy and active social responsibility.",
  },
  {
    code: "04",
    title: "Mentorship & Leadership",
    desc: "Guided peer-leadership training building confidence, communication, and collaboration.",
  },
];

const outcomes = [
  "Creative Thinking & Teamwork",
  "Confident Communication",
  "Empathy & Civic Awareness",
  "Leadership & Life Skills",
];

const StudentEnrichmentProgramePage = () => {
  const [development, setDevelopment] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    studentEnrichmentService
      .getStudentEnrichment()
      .then((data) => {
        if (active && data?.documents) {
          setDevelopment([...data.documents].reverse());
        }
      })
      .catch((error) => {
        console.error("Fail to get Student Enrichment", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const enrichedIntro = (
    <div className="space-y-4">
      <p>
        The Student Enrichment Programme at NKBGS School is a dynamic initiative
        aimed at cultivating well-rounded individuals. This comprehensive
        programme features a variety of activities, such as skill-building
        workshops, cultural festivals, and inter-school competitions, providing
        students with opportunities to discover and develop their interests.
        Special emphasis is placed on extracurricular activities like music,
        drama, and sports, which help nurture creativity and teamwork.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
        {enrichmentPillars.map((item) => (
          <div
            key={item.code}
            className="rounded-[10px] bg-[#F7F4EC]/75 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-4 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-nav text-xs font-bold text-[#C8A96B]">
                {item.code}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8A96B]" />
            </div>
            <h3 className="font-serif text-base font-bold text-[#10243A] dark:text-white">
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#687887] dark:text-[#CBD5E1] leading-relaxed">
              {item.desc}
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
          <SparklesIcon className="w-5 h-5" />
          <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em]">
            Holistic Growth
          </span>
        </div>
        <h3 className="font-serif text-xl font-bold text-white leading-snug">
          Life Skills for Future Endeavors
        </h3>
        <ul className="space-y-2.5 text-xs sm:text-sm text-[#CBD5E1]">
          {outcomes.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C8A96B] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-2.5">
        <div className="flex items-center gap-2 text-[#B59454] dark:text-[#C8A96B]">
          <UserGroupIcon className="w-4 h-4" />
          <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em]">
            Beyond Academics
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#263445] dark:text-[#CBD5E1] leading-relaxed">
          Combining music, drama, athletics, mentorship, and community service
          to nurture confident young leaders.
        </p>
      </div>
    </div>
  );

  return (
    <Container>
      <BackgroundWithData
        eyebrow="Beyond Curriculum"
        heading="Student Enrichment Programe"
        subtitle="Cultivating creativity, leadership, confidence, and essential life skills beyond classroom academics."
        sectionEyebrow="Holistic Student Development"
        sectionTitle="Enrichment Pillars &amp; Leadership Training"
        para1={enrichedIntro}
        para2="Additionally, the programme includes community service projects that encourage students to engage with their local environment, fostering empathy and a sense of social responsibility. Mentorship and leadership training are integral components, empowering students to take initiative and lead their peers effectively. Through these enriching experiences, students gain confidence, enhance their communication skills, and learn the value of collaboration. Overall, the Student Enrichment Programme at NKBGS School not only prepares students for academic success but also equips them with the life skills necessary for future endeavors."
        aside={aside}
        development={development}
        loading={loading}
      />
    </Container>
  );
};

export default StudentEnrichmentProgramePage;
