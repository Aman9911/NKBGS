import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import Image from "next/image";

export const metadata = {
  title: "CCE And CBSE Initiatives",
};

const valueTopics = [
  "Love for Family",
  "Helping Others",
  "Bringing Life Style Changes",
  "Striving for Better Life",
  "No Wastage of Food",
  "Eco Buddies",
  "Safety Around",
  "Being Polite",
  "Honesty",
  "Team work",
  "Celebrating Diversity",
  "Nurturing Nature",
];

const valueSteps = [
  {
    step: "01",
    label: "Story / Case Study",
    desc: "Teacher selects a Value Card and narrates an anecdote or scenario.",
  },
  {
    step: "02",
    label: "Decipher & Solve",
    desc: "Students analyse the ethical dilemma and explore thoughtful solutions.",
  },
  {
    step: "03",
    label: "Open Forum",
    desc: "Guided class dialogue reinforces real-world learning outcomes.",
  },
];

const pecCardElements = [
  "Abilities to be focused by the activities",
  "Activities to be organized",
  "Process of organising the activities",
  "Equipment that will be needed",
  "Safety measures to be taken",
  "Skills to be developed",
];

const fitnessPillars = [
  "Agility",
  "Balance",
  "Coordination",
  "Speed",
  "Strength",
];

const CceAndCbseInitiatives = () => {
  return (
    <Container>
      <PageHeader
        eyebrow="CBSE Pedagogy"
        title="CCE &amp; CBSE Initiatives"
        subtitle="Integrating Value Education Cards and Physical Education Cards into everyday learning."
      />
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
        {/* Section 1: Value Education Cards + CCE Framework Visual */}
        <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                  Moral &amp; Ethical Learning
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#10243A] dark:text-white mt-1">
                  Implementation of Value Education Cards
                </h2>
                <div className="w-12 h-[2px] bg-[#C8A96B] mt-3" />
              </div>

              <p className="text-sm sm:text-base leading-[1.8] text-[#263445] dark:text-[#E5E0D5]">
                As per the CCE a child should be well acquainted with a value
                system. At NKBGS moral values are taught across all standards,
                though special emphasis is laid on value education at primary
                level. Topics like: Love for Family, Helping Others, Bringing
                Life Style Changes, Striving for Better Life, No Wastage of Food,
                Eco Buddies, Safety Around, Being Polite, Honesty, Team work,
                Celebrating Diversity, Nurturing Nature etc. Among the multiple
                value cards, the teacher chooses one and reads out a story /
                case study. The children try to decipher the problem and look for
                solutions. The card also mentions the learning outcomes. Moral
                issues are discussed with the aid of anecdotes. This is further
                discussed in an open forum.
              </p>

              {/* Classroom Process Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {valueSteps.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-[10px] bg-[#F7F4EC]/80 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-4 space-y-1.5"
                  >
                    <span className="font-nav text-xs font-bold text-[#C8A96B]">
                      {item.step}
                    </span>
                    <h3 className="font-serif text-sm font-bold text-[#10243A] dark:text-white">
                      {item.label}
                    </h3>
                    <p className="text-xs text-[#687887] dark:text-[#CBD5E1] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Key Value Themes */}
              <div className="space-y-2.5 pt-1">
                <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#687887] dark:text-[#94A3B8] block">
                  Core Value Card Themes
                </span>
                <div className="flex flex-wrap gap-2">
                  {valueTopics.map((topic) => (
                    <span
                      key={topic}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-[#E2E8F0]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: CCE Diagram Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[#E5E0D5] dark:border-[#1E354D] pb-3">
                  <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C8A96B]">
                    Assessment Pillars
                  </span>
                  <span className="font-nav text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#10243A] text-white dark:bg-[#C8A96B] dark:text-[#10243A]">
                    CCE Model
                  </span>
                </div>
                <div className="rounded-[10px] bg-white p-3 border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center">
                  <Image
                    width={900}
                    height={600}
                    alt="CCE Initiatives"
                    src="/images/cce.png"
                    className="w-full h-auto max-h-[380px] object-contain rounded-[6px]"
                  />
                </div>
                <p className="text-xs text-[#687887] dark:text-[#CBD5E1] text-center leading-relaxed">
                  Continuous, Comprehensive &amp; Evaluation framework nurturing
                  scholastic and co-scholastic growth.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Physical Education Cards (PEC) */}
        <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-5">
            <div>
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                Active Wellness
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#10243A] dark:text-white mt-1">
                Physical Education Cards (PEC)
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {fitnessPillars.map((pillar) => (
                <span
                  key={pillar}
                  className="px-2.5 py-1 rounded-full font-nav text-[11px] font-semibold bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B] border border-[#E5E0D5] dark:border-[#1E354D]"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm sm:text-base leading-[1.85] text-[#263445] dark:text-[#E5E0D5]">
                Integrating Physical Education with scholastic for holistic
                development of students. Linking PEC activities to know the
                principles of movement and understand the impact they have on
                child development, understand the importance of agility,
                balance, coordination, speed and strength to the physical
                development of young children. PEC activities are fruitful as
                they keep the students active for most of the time. Such
                settings create a health promoting environment which in turn
                promotes learning. As a result more emphasis is laid on being
                physically active and enjoyment of physical activity rather than
                just winning competitions and excelling. These cards when used
                effectively, would result in achieving desired outcomes through
                behavioral modification.
              </p>
              <p className="text-sm sm:text-base leading-[1.85] text-[#263445] dark:text-[#E5E0D5]">
                Each Card is aimed at providing the essential information needed
                for engaging all the students of the concerned class in the
                selected game/ activity. The title of the Card specifies the
                abilities to be focused by the particular activities, the
                activities to be organized, the process of organising the
                activities, equipment that will be needed, safety measures to be
                taken and the skills to be developed. Lessons are designed to
                inspire students and have fun while helping them to learn and
                become physically confident and competent. Workshop on the same
                has been conducted by Mr Mukesh Kohli, a CBSE authorized
                resource person, who has trained teachers on its implementation.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-[12px] bg-[#10243A] dark:bg-[#0B1C2B] border border-[#1E354D] p-6 text-white space-y-4">
                <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-[#C8A96B] block">
                  Card Structure
                </span>
                <h3 className="font-serif text-xl font-bold text-white">
                  What Each PEC Card Defines
                </h3>
                <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
                  {pecCardElements.map((item, idx) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="font-nav text-[11px] font-bold px-2 py-0.5 rounded bg-white/10 text-[#C8A96B] shrink-0 mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] px-5 py-4 space-y-1">
                <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B59454] block">
                  Faculty Training Workshop
                </span>
                <p className="text-sm text-[#263445] dark:text-[#CBD5E1] leading-relaxed">
                  Conducted by{" "}
                  <strong className="text-[#10243A] dark:text-white">
                    Mr. Mukesh Kohli
                  </strong>
                  , CBSE Authorized Resource Person, training teachers on
                  effective PEC implementation.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Container>
  );
};

export default CceAndCbseInitiatives;
