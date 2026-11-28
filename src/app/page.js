import HomePageModal from "./components/client/modals/HomePageModal";
import HeroBanner from "./components/client/HeroBanner";
import Message from "./components/client/Message";
import AcademicProgrammes from "./components/client/AcademicProgrammes";
import Carousel from "./components/client/Carousel";
import Infrastructure from "./components/client/Infrastructure/Infrastructure";
import Life from "./components/client/Life";
import AchievementsStats from "./components/client/AchievementsStats";
import Feedback from "./components/Feedback";
import UpcomingEvents from "./components/client/UpcomingEvents";
import AdmissionCTA from "./components/client/AdmissionCTA";
import SectionHeader from "./components/ui/SectionHeader";
import LuxuryContainer from "./components/ui/LuxuryContainer";

export default function Home() {
  return (
    <div className="bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#263445] dark:text-[#E5E0D5] transition-colors duration-200">
      <HomePageModal />

      {/* 1. Full-Width Cinematic Campus Hero */}
      <div className="mt-14 md:mt-[4.5rem] lg:mt-[6rem]">
        <HeroBanner />
      </div>

      {/* 2. About the School Section (Warm Ivory) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#F7F4EC] dark:bg-[#0B1C2B]">
        <LuxuryContainer>
          <Message
            showCampusImage
            heading="Welcome to N.K. Bagrodia Global School"
            content="Seth Sagarmal Bagrodia Charitable Trust is the apex body managing this school. Late Sh. N.K. Bagrodia, founder President, a Visionary, had a dream for providing quality education to the children from middle class and common citizens at a reasonable fee structure. He was a firm believer that quality education with holistic approach is the most important and effective instrument for transforming the society. We can only create a healthy society, where the people will be responsible socially and economically productive and patriotic with cultural root of the country and at the same time provide them the education keeping in view the fast changing scenario in global education. India cannot be at par with the developed countries unless our education standard becomes comparable with the international standards. N. K. Bagrodia Global School has been established with a mission to provide education with a global curriculum supported with world class infrastructure, faculty and progressive management."
          />
        </LuxuryContainer>
      </section>

      {/* 3. Academic Programmes Section (Pure White) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white dark:bg-[#10243A]/40 border-y border-[#E5E0D5] dark:border-[#1E354D]">
        <LuxuryContainer>
          <AcademicProgrammes />
        </LuxuryContainer>
      </section>

      {/* 4. Why Choose Our School & Campus Portals (Warm Ivory) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#F7F4EC] dark:bg-[#0B1C2B]">
        <LuxuryContainer>
          <Carousel />
        </LuxuryContainer>
      </section>

      {/* 5. Campus & Infrastructure Gallery (Pure White) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white dark:bg-[#10243A]/40 border-y border-[#E5E0D5] dark:border-[#1E354D]">
        <LuxuryContainer>
          <SectionHeader
            eyebrow="Campus &amp; Facilities"
            title="Infrastructural Highlights"
            subtitle="Thoughtfully designed classrooms, specialized laboratories, and serene learning spaces built to international standards."
          />
          <Infrastructure />
        </LuxuryContainer>
      </section>

      {/* 6. Teaching Methodology & Educational Philosophy (Royal Navy) */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#10243A] border-b border-[#C8A96B]/25">
        <LuxuryContainer>
          <Life />
        </LuxuryContainer>
      </section>

      {/* 7. Student Achievements & Statistics (Royal Navy Deep) */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#0B1C2B] border-b border-[#C8A96B]/30">
        <LuxuryContainer>
          <AchievementsStats />
        </LuxuryContainer>
      </section>

      {/* 8. Testimonials from Parents & Students (Warm Ivory) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#F7F4EC] dark:bg-[#0B1C2B]">
        <LuxuryContainer>
          <Feedback />
        </LuxuryContainer>
      </section>

      {/* 9. News, Events & School Updates (Pure White) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white dark:bg-[#10243A]/40 border-y border-[#E5E0D5] dark:border-[#1E354D]">
        <LuxuryContainer>
          <SectionHeader
            eyebrow="School Chronicle"
            title="News, Events &amp; School Updates"
            subtitle="Stay informed with upcoming programmes, academic calendars, and campus announcements."
          />
          <UpcomingEvents />
        </LuxuryContainer>
      </section>

      {/* 10. Admission Enquiry CTA Section (Warm Ivory backdrop + Royal Navy card) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#F7F4EC] dark:bg-[#0B1C2B]">
        <LuxuryContainer>
          <AdmissionCTA />
        </LuxuryContainer>
      </section>
    </div>
  );
}
