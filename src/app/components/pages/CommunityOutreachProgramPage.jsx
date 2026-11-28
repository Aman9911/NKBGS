"use client";
import BackgroundWithData from "@/app/components/client/BackgroundWithData";
import Container from "@/app/components/client/Container";
import communityOutreachService from "@/appwrite/appwriteCommunityOutreach";
import { GlobeAltIcon, HeartIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

const outreachActivities = [
  {
    code: "01",
    title: "Workshops & Sessions",
    desc: "Educational outreach connecting classrooms with local community learners.",
  },
  {
    code: "02",
    title: "Health & Awareness Camps",
    desc: "Practical initiatives supporting well-being across neighboring communities.",
  },
  {
    code: "03",
    title: "Student-Led Planning",
    desc: "Learners collaborate with local bodies to organize resources and deliver impact.",
  },
];

const CommunityOutreachProgramPage = () => {
  const [development, setDevelopment] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    communityOutreachService
      .getCommunityOutreach()
      .then((data) => {
        if (active && data?.documents) {
          setDevelopment([...data.documents].reverse());
        }
      })
      .catch((error) => {
        console.error("Fail to get CommunityOutreach data : ", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const aside = (
    <div className="space-y-4">
      <div className="rounded-[12px] bg-[#10243A] dark:bg-[#0B1C2B] border border-[#1E354D] p-6 text-white space-y-4">
        <div className="flex items-center gap-2 text-[#C8A96B]">
          <HeartIcon className="w-5 h-5" />
          <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em]">
            Outreach Initiatives
          </span>
        </div>
        <div className="space-y-3">
          {outreachActivities.map((item) => (
            <div
              key={item.code}
              className="rounded-[8px] bg-white/5 border border-white/10 p-3.5 space-y-1"
            >
              <div className="flex items-center gap-2">
                <span className="font-nav text-xs font-bold text-[#C8A96B]">
                  {item.code}
                </span>
                <h3 className="font-serif text-sm font-bold text-white">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-2.5">
        <div className="flex items-center gap-2 text-[#B59454] dark:text-[#C8A96B]">
          <GlobeAltIcon className="w-4 h-4" />
          <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em]">
            Global Citizenship
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#263445] dark:text-[#CBD5E1] leading-relaxed">
          Cultivating empathy, civic duty, teamwork, and proactive leadership
          through real-world community service.
        </p>
      </div>
    </div>
  );

  return (
    <Container>
      <BackgroundWithData
        eyebrow="Social Responsibility"
        heading="Community Outreach Program"
        subtitle="Bridging school and community through workshops, health camps, and student-led service."
        sectionEyebrow="Civic Engagement &amp; Empathy"
        sectionTitle="Service, Leadership &amp; Community Impact"
        para1="The Community Outreach Program organized by NKBGS exemplifies the institution's commitment to fostering social responsibility among its students. This initiative aims to bridge the gap between the school and the local community, encouraging students to engage with and support those in need. Through various activities such as workshops, health camps, and educational sessions, the program not only serves the community but also instills a sense of empathy and civic duty in the students."
        para2="Students play an active role in the planning and execution of the outreach activities, allowing them to take ownership of their contributions. By collaborating with local organizations, they gain valuable insights into community issues and learn to develop solutions that can make a real difference. This hands-on experience enhances their leadership skills and promotes teamwork, as they work together to identify community needs and mobilize resources effectively."
        para3="The impact of the Community Outreach Program is profound, as it not only benefits the recipients but also enriches the students’ educational journey. Through direct interaction with diverse populations, students gain a deeper understanding of social issues, cultivating compassion and a sense of global citizenship. The program not only shapes their character but also empowers them to become proactive and informed members of society, equipped to contribute positively to their communities in the future."
        aside={aside}
        development={development}
        loading={loading}
      />
    </Container>
  );
};

export default CommunityOutreachProgramPage;
