import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import AcademicWingTabs from "@/app/components/client/AcademicWingTabs";

export const metadata = {
  title: "Secondary",
};

const multipleAssessmentItems = [
  "Class Discussion",
  "Oral Tests",
  "Group Activities",
  "Concept Map",
  "Graphic Organizers",
  "PowerPoint Presentation etc.",
];

const portfolioItems = [
  "CW/HW Assignment",
  "Self/Peer",
  "Student Artefacts",
  "Students Reflection",
  "Display of students’ exemplary work and finding in the related area",
];

const subjectEnrichmentRows = [
  {
    subjects: "English & Hindi / Sanskrit / French",
    details:
      "Subject enrichment activities aim at enrichment of the understanding and skill development of students: Speaking and listening skills, Vocabulary Enrichment, and Enhancement of students’ awareness and sensitivity through relevant and suitable literature.",
  },
  {
    subjects: "Science",
    details:
      "Development of Scientific processes through experiments and explorations.",
  },
  {
    subjects: "Mathematics",
    details:
      "Enhancement of Mathematical skills through lab activities and explorations.",
  },
  {
    subjects: "Social Science",
    details:
      "Map work and Project work related to art and culture that includes development of Life Skills.",
  },
];

const eightPointGrades = [
  { range: "91–100", grade: "A1" },
  { range: "81–90", grade: "A2" },
  { range: "71–80", grade: "B1" },
  { range: "61–70", grade: "B2" },
  { range: "51–60", grade: "C1" },
  { range: "41–50", grade: "C2" },
  { range: "33–40", grade: "D" },
  { range: "32 & below", grade: "E (Essential repeat)" },
];

const classXPoints = [
  "Retest will be conducted only in genuine Medical Emergencies / On Duty cases.",
  "Any Application / Medical certificate with a request letter should be submitted within one week of the leave taken after which it will not be accepted and the student will be marked absent.",
  "For a student using unfair means / cheating during any examination, the answer sheet would not be evaluated and the student would be awarded ‘Zero’ in that exam.",
  "No student shall be allowed to take the Board Examination unless he/she has completed 75% attendance.",
  "In case of long term absenteeism on medical grounds, only 15% of medical leave shall be considered and 60% normal attendance is compulsory as per CBSE attendance bye laws.",
];

const classIXPoints = [
  "In order to be declared PASS, a student must secure at least 33% marks in each of the 5 main subjects (separately in Theory and Internal Assessment) in Annual Examination.",
  "It is compulsory for the students to appear in all Examinations / Assessments. However, if a student remains absent on any exam day due to unavoidable circumstances or medical reasons, parents are requested to inform the school reception or mail at the school email ID on the very same day / at the earliest.",
  "Retest will be conducted only in genuine Medical Emergencies / On Duty cases.",
  "Any Application / Medical certificate with a request letter should be submitted within one week of the leave taken after which it will not be accepted and the student will be marked absent.",
  "For a student using unfair means / cheating during any examination, the answer sheet would not be evaluated and the student would be awarded ‘Zero’ in that exam.",
  "No student shall be allowed to take the Annual Examination unless he/she has completed 75% attendance.",
  "In case of long term absenteeism on medical grounds, only 15% of medical leave shall be considered and 60% normal attendance is compulsory as per CBSE attendance bye laws.",
];

const InternalAssessmentCards = ({ periodicNote }) => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="rounded-[12px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-nav text-xs font-semibold text-[#C8A96B]">
            01 · 5 MARKS
          </span>
          <span className="font-nav text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#10243A] text-white dark:bg-[#C8A96B] dark:text-[#10243A]">
            Periodic Tests
          </span>
        </div>
        <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-white mb-2">
          Periodic Tests (5 Marks)
        </h3>
        <div className="text-sm text-[#263445] dark:text-[#CBD5E1] leading-relaxed space-y-2.5">
          {periodicNote}
        </div>
      </div>

      <div className="rounded-[12px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-nav text-xs font-semibold text-[#C8A96B]">
            02 · 5 MARKS
          </span>
          <span className="font-nav text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#10243A] text-white dark:bg-[#C8A96B] dark:text-[#10243A]">
            Diverse Techniques
          </span>
        </div>
        <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-white mb-2">
          Multiple Assessment (5 Marks)
        </h3>
        <p className="text-sm text-[#687887] dark:text-[#94A3B8] mb-3">
          This will cover multiple and diverse techniques like:
        </p>
        <div className="flex flex-wrap gap-2">
          {multipleAssessmentItems.map((item) => (
            <span
              key={item}
              className="px-3 py-1 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-xs font-medium text-[#263445] dark:text-[#E2E8F0]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-[12px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 sm:p-6 md:col-span-2">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-nav text-xs font-semibold text-[#C8A96B]">
            03 · 5 MARKS
          </span>
          <span className="font-nav text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#10243A] text-white dark:bg-[#C8A96B] dark:text-[#10243A]">
            Journal / Notebook
          </span>
        </div>
        <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-white mb-2">
          Portfolio (5 Marks)
        </h3>
        <p className="text-sm text-[#263445] dark:text-[#CBD5E1] leading-relaxed mb-3">
          It is a collection of students’ work representing a selection of
          performances that is assembled over time and describes the students’
          effort, progress, growth and achievement in key areas. The portfolio
          may take the form of a journal or notebook. This will cover:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {portfolioItems.map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 rounded-[8px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] px-3.5 py-2.5 text-sm text-[#263445] dark:text-[#CBD5E1]"
            >
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C8A96B] shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] overflow-hidden">
      <div className="bg-[#10243A] dark:bg-[#0B1C2B] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-[#C8A96B] block">
            04 · Internal Assessment Component
          </span>
          <h3 className="font-serif text-lg font-semibold text-white">
            Subject Enrichment Activity (5 Marks)
          </h3>
        </div>
        <span className="font-nav text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-[#C8A96B]">
          Subject-wise Focus
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-[#F7F4EC] dark:bg-[#132942] border-b border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-[#C8A96B] font-nav text-xs uppercase tracking-wider">
              <th className="py-3 px-4 text-left w-56">Subjects</th>
              <th className="py-3 px-4 text-left">Enrichment Focus</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D] bg-white dark:bg-[#10243A]">
            {subjectEnrichmentRows.map((row) => (
              <tr key={row.subjects}>
                <td className="py-3.5 px-4 font-semibold text-[#10243A] dark:text-white align-top">
                  {row.subjects}
                </td>
                <td className="py-3.5 px-4 text-[#263445] dark:text-[#CBD5E1] leading-relaxed">
                  {row.details}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const CoScholasticSection = () => (
  <div className="space-y-4">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="rounded-[12px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 sm:p-6">
        <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-white mb-2">
          3. Art Education
        </h3>
        <p className="text-sm text-[#263445] dark:text-[#CBD5E1] leading-relaxed">
          Students will select either a Visual Art (includes Drawing, Painting,
          Craft etc.) or a Performing Art (either Dance or Music). Students’
          participation in activities/competitions form the basis of assessing
          the students.
        </p>
      </div>
      <div className="rounded-[12px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 sm:p-6">
        <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-white mb-2">
          4. Health and Physical Education
        </h3>
        <p className="text-sm text-[#263445] dark:text-[#CBD5E1] leading-relaxed">
          Students will select and participate in sports activities of their
          choice. An objective assessment will be made based on the level of
          performance/participation demonstrated by the students throughout a
          year.
        </p>
      </div>
    </div>

    <div className="rounded-[10px] bg-[#10243A] dark:bg-[#0B1C2B] border border-[#1E354D] px-5 py-4 text-sm font-medium text-white flex items-center gap-3">
      <span className="h-2.5 w-2.5 rounded-full bg-[#C8A96B] shrink-0" />
      <span>
        Students will be graded on a{" "}
        <strong className="text-[#C8A96B]">5-point scale (A to E)</strong> for
        Art Education and Health and Physical Education.
      </span>
    </div>
  </div>
);

const Secondary = () => {
  return (
    <Container>
      <PageHeader
        eyebrow="Academic Wing"
        title="Secondary Wing — Assessment &amp; Promotion Criteria"
        subtitle="Class X &amp; Class IX assessment structure and promotion guidelines issued by CBSE"
      />
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
        <div className="space-y-4">
          <AcademicWingTabs />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#class-x"
              className="px-4 py-1.5 rounded-full text-xs font-nav font-semibold border border-[#C8A96B] text-[#10243A] dark:text-[#C8A96B] bg-[#F7F4EC] dark:bg-[#10243A] hover:bg-[#C8A96B] hover:text-[#10243A] transition-colors"
            >
              Jump to Class X (Board Pattern)
            </a>
            <a
              href="#class-ix"
              className="px-4 py-1.5 rounded-full text-xs font-nav font-semibold border border-[#E5E0D5] dark:border-[#1E354D] text-[#687887] dark:text-[#CBD5E1] bg-white dark:bg-[#10243A] hover:border-[#C8A96B] hover:text-[#10243A] dark:hover:text-white transition-colors"
            >
              Jump to Class IX (Annual Exam Pattern)
            </a>
          </div>
        </div>

        {/* CLASS X SECTION */}
        <section
          id="class-x"
          className="scroll-mt-24 rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10 space-y-8"
        >
          <div className="border-b border-[#E5E0D5] dark:border-[#1E354D] pb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-nav text-xs uppercase tracking-[0.18em] text-[#C8A96B] font-semibold">
                CBSE Board Class · Secondary
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#10243A] dark:text-white mt-1">
                Class X — Assessment Structure (Total 100 Marks)
              </h2>
            </div>
            <span className="font-nav text-xs font-medium px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B] border border-[#E5E0D5] dark:border-[#1E354D]">
              CBSE Guidelines
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
            The assessment pattern is followed as per the guidelines issued by
            CBSE across the five core subjects (English, Hindi / Sanskrit /
            French, Science, Mathematics, and Social Science).
          </p>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-[12px] bg-[#10243A] dark:bg-[#0B1C2B] text-white p-6 border border-[#1E354D]">
              <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-[#C8A96B]">
                1. Board Examination
              </span>
              <div className="font-serif text-3xl font-bold text-white mt-1">
                80 Marks
              </div>
              <p className="text-xs sm:text-sm text-[#CBD5E1] mt-3 leading-relaxed">
                Student has to secure <strong className="text-white">33% marks</strong>{" "}
                out of 80 marks in each subject. The exam will be conducted by
                the CBSE covering 100% syllabus of the subject.
              </p>
            </div>

            <div className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] p-6 border border-[#E5E0D5] dark:border-[#1E354D]">
              <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-[#B59454]">
                2. Internal Assessment
              </span>
              <div className="font-serif text-3xl font-bold text-[#10243A] dark:text-white mt-1">
                20 Marks
              </div>
              <p className="text-xs sm:text-sm text-[#263445] dark:text-[#CBD5E1] mt-3 leading-relaxed">
                Student has to secure{" "}
                <strong className="text-[#10243A] dark:text-white">
                  33% marks
                </strong>{" "}
                out of overall 20 marks in each subject (Periodic Tests 5 +
                Multiple Assessment 5 + Portfolio 5 + Subject Enrichment 5).
              </p>
            </div>

            <div className="rounded-[12px] bg-white dark:bg-[#132942] p-6 border border-[#E5E0D5] dark:border-[#1E354D]">
              <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-[#B59454]">
                6th Additional Skill Subject
              </span>
              <div className="font-serif text-xl font-bold text-[#10243A] dark:text-white mt-1">
                Artificial Intelligence
              </div>
              <div className="mt-3 space-y-1.5 text-sm text-[#263445] dark:text-[#CBD5E1]">
                <p>
                  • Board Examination:{" "}
                  <strong className="text-[#10243A] dark:text-white">
                    50 Marks
                  </strong>
                </p>
                <p>
                  • Practical Examination:{" "}
                  <strong className="text-[#10243A] dark:text-white">
                    50 Marks
                  </strong>
                </p>
              </div>
            </div>
          </div>

          <InternalAssessmentCards
            periodicNote={
              <p>
                Three Periodic Tests are conducted and the{" "}
                <strong className="text-[#10243A] dark:text-white">
                  average of best two tests
                </strong>{" "}
                will be taken for the final marks submission.
              </p>
            }
          />

          {/* Class X Weightage Calculation Table */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#10243A] dark:text-white">
              Weightage Calculation for Promotion (Class X)
            </h3>
            <div className="overflow-x-auto rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D]">
              <table className="w-full min-w-[780px] text-xs sm:text-sm border-collapse text-center">
                <thead>
                  <tr className="bg-[#10243A] dark:bg-[#0B1C2B] text-white font-nav">
                    <th
                      colSpan={5}
                      className="py-3 px-2 border-b border-r border-white/15 text-[#C8A96B]"
                    >
                      Periodic Tests
                    </th>
                    <th
                      rowSpan={3}
                      className="py-3 px-2 border-b border-r border-white/15"
                    >
                      Multiple Assessment (B)
                    </th>
                    <th
                      rowSpan={3}
                      className="py-3 px-2 border-b border-r border-white/15"
                    >
                      Portfolio (C)
                    </th>
                    <th
                      rowSpan={3}
                      className="py-3 px-2 border-b border-r border-white/15"
                    >
                      Subject Enrichment (D)
                    </th>
                    <th
                      rowSpan={3}
                      className="py-3 px-2 border-b border-r border-white/15"
                    >
                      Board Exam (E)
                    </th>
                    <th rowSpan={3} className="py-3 px-2 border-b">
                      Grand Total (A+B+C+D+E)
                    </th>
                  </tr>
                  <tr className="bg-[#16304B] dark:bg-[#0E2235] text-[#E2E8F0] text-xs">
                    <th
                      rowSpan={2}
                      className="py-2.5 px-2 border-b border-r border-white/15"
                    >
                      PT1 (40)
                    </th>
                    <th
                      rowSpan={2}
                      className="py-2.5 px-2 border-b border-r border-white/15"
                    >
                      PT2 (80)
                    </th>
                    <th className="py-2 px-2 border-b border-r border-white/15">
                      PT3 / Preboard - 1 (80)
                    </th>
                    <th className="py-2 px-2 border-b border-r border-white/15">
                      Pre-Board - II (80)
                    </th>
                    <th
                      rowSpan={2}
                      className="py-2.5 px-2 border-b border-r border-white/15 text-[#C8A96B]"
                    >
                      Average of best two PBs (A)
                    </th>
                  </tr>
                  <tr className="bg-[#1B3A5A] dark:bg-[#122940] text-[#CBD5E1] text-[11px]">
                    <th
                      colSpan={2}
                      className="py-2 px-2 border-b border-r border-white/15"
                    >
                      Best of PT 3 / Pre Board
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] font-semibold text-[#10243A] dark:text-white">
                  <tr>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      10
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      10
                    </td>
                    <td
                      colSpan={2}
                      className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]"
                    >
                      10
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D] text-[#B59454] dark:text-[#C8A96B]">
                      5
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      5
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      5
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      5
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-[#C8A96B]">
                      80
                    </td>
                    <td className="py-3 px-2 bg-[#10243A] text-[#C8A96B] font-bold">
                      100
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <CoScholasticSection />

          {/* Class X Points to be noted */}
          <div className="rounded-[12px] bg-[#F7F4EC]/60 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 sm:p-6 space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-white">
              Points to be Noted (Class X)
            </h3>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-[#263445] dark:text-[#CBD5E1] leading-relaxed">
              {classXPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ol>
          </div>
        </section>

        {/* CLASS IX SECTION */}
        <section
          id="class-ix"
          className="scroll-mt-24 rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10 space-y-8"
        >
          <div className="border-b border-[#E5E0D5] dark:border-[#1E354D] pb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-nav text-xs uppercase tracking-[0.18em] text-[#C8A96B] font-semibold">
                Annual Examination · Secondary
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#10243A] dark:text-white mt-1">
                Class IX — Assessment &amp; Promotion Criteria
              </h2>
            </div>
            <span className="font-nav text-xs font-medium px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B] border border-[#E5E0D5] dark:border-[#1E354D]">
              Total 100 Marks
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
            The assessment pattern is followed as per the guidelines issued by
            CBSE across the core subjects (English, Hindi / Sanskrit / French,
            Science, Mathematics, and Social Science).
          </p>

          {/* Class IX Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-[12px] bg-[#10243A] dark:bg-[#0B1C2B] text-white p-6 border border-[#1E354D]">
              <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-[#C8A96B]">
                1. Annual Exam
              </span>
              <div className="font-serif text-3xl font-bold text-white mt-1">
                80 Marks
              </div>
              <p className="text-xs text-[#C8A96B] font-medium mt-1">
                Student has to secure 33% marks out of 80 marks in each subject
              </p>
              <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#CBD5E1] list-disc pl-4 leading-relaxed">
                <li>
                  School conducts Annual Exam for 80 marks covering 100%
                  syllabus of each subject.
                </li>
                <li>
                  Marks and Grades will be awarded for individual subjects.
                </li>
                <li>8-point grading system will be followed.</li>
              </ul>
            </div>

            <div className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] p-6 border border-[#E5E0D5] dark:border-[#1E354D]">
              <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-[#B59454]">
                2. Internal Assessment
              </span>
              <div className="font-serif text-3xl font-bold text-[#10243A] dark:text-white mt-1">
                20 Marks
              </div>
              <p className="text-xs sm:text-sm text-[#263445] dark:text-[#CBD5E1] mt-3 leading-relaxed">
                Student has to secure{" "}
                <strong className="text-[#10243A] dark:text-white">
                  33% marks
                </strong>{" "}
                out of overall 20 marks in each subject (Periodic Tests 5 +
                Multiple Assessment 5 + Portfolio 5 + Subject Enrichment 5).
              </p>
            </div>

            <div className="rounded-[12px] bg-white dark:bg-[#132942] p-6 border border-[#E5E0D5] dark:border-[#1E354D]">
              <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-[#B59454]">
                6th Additional Skill Subject
              </span>
              <div className="font-serif text-xl font-bold text-[#10243A] dark:text-white mt-1">
                Artificial Intelligence
              </div>
              <div className="mt-3 space-y-1.5 text-sm text-[#263445] dark:text-[#CBD5E1]">
                <p>
                  • Annual Examination:{" "}
                  <strong className="text-[#10243A] dark:text-white">
                    50 Marks
                  </strong>
                </p>
                <p>
                  • Practical Examination:{" "}
                  <strong className="text-[#10243A] dark:text-white">
                    50 Marks
                  </strong>
                </p>
              </div>
            </div>
          </div>

          <InternalAssessmentCards
            periodicNote={
              <>
                <p>
                  Three Periodic Tests and the{" "}
                  <strong className="text-[#10243A] dark:text-white">
                    average of best two tests
                  </strong>{" "}
                  will be taken for final marks submission.
                </p>
                <p>
                  For the purpose of gradient learning,{" "}
                  <strong className="text-[#10243A] dark:text-white">
                    the three tests will include Pre Mid Term (PT-1), Mid Term
                    (PT-2) and Post Mid Term (PT-3)
                  </strong>{" "}
                  with the portion of syllabus cumulatively covered, preparing
                  students for the Final Exam with 100% syllabus coverage.
                </p>
              </>
            }
          />

          {/* Class IX Weightage Calculation Table */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#10243A] dark:text-white">
              Weightage Calculation for Promotion (Class IX)
            </h3>
            <div className="overflow-x-auto rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D]">
              <table className="w-full min-w-[820px] text-xs sm:text-sm border-collapse text-center">
                <thead>
                  <tr className="bg-[#10243A] dark:bg-[#0B1C2B] text-white font-nav">
                    <th
                      colSpan={4}
                      className="py-3 px-2 border-b border-r border-white/15 text-[#C8A96B]"
                    >
                      Periodic Tests
                    </th>
                    <th
                      rowSpan={2}
                      className="py-3 px-2 border-b border-r border-white/15"
                    >
                      Multiple Assessments (B)
                    </th>
                    <th
                      rowSpan={2}
                      className="py-3 px-2 border-b border-r border-white/15"
                    >
                      Portfolio (C)
                    </th>
                    <th
                      rowSpan={2}
                      className="py-3 px-2 border-b border-r border-white/15"
                    >
                      Subject Enrichment (D)
                    </th>
                    <th
                      rowSpan={2}
                      className="py-3 px-2 border-b border-r border-white/15 text-[#C8A96B]"
                    >
                      IA (E) (A+B+C+D)
                    </th>
                    <th
                      rowSpan={2}
                      className="py-3 px-2 border-b border-r border-white/15"
                    >
                      PT2 / Mid term (F) (80)
                    </th>
                    <th
                      rowSpan={2}
                      className="py-3 px-2 border-b border-r border-white/15"
                    >
                      Annual Exam (G) (80)
                    </th>
                    <th rowSpan={2} className="py-3 px-2 border-b">
                      Grand Total (E+F+G)
                    </th>
                  </tr>
                  <tr className="bg-[#16304B] dark:bg-[#0E2235] text-[#E2E8F0] text-xs">
                    <th className="py-2.5 px-2 border-b border-r border-white/15">
                      PT1 (40)
                    </th>
                    <th className="py-2.5 px-2 border-b border-r border-white/15">
                      PT2 / Mid term (80)
                    </th>
                    <th className="py-2.5 px-2 border-b border-r border-white/15">
                      PT3 (40)
                    </th>
                    <th className="py-2.5 px-2 border-b border-r border-white/15 text-[#C8A96B]">
                      Average of best two PTs (A)
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] font-semibold text-[#10243A] dark:text-white">
                  <tr>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      10
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      10
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      10
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      5
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      5
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      5
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      5
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D] text-[#B59454] dark:text-[#C8A96B]">
                      20
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      30
                    </td>
                    <td className="py-3 px-2 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      50
                    </td>
                    <td className="py-3 px-2 bg-[#10243A] text-[#C8A96B] font-bold">
                      100
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 8-Point Grading System */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#10243A] dark:text-white">
              8-Point Grading System (Class IX)
            </h3>
            <div className="overflow-x-auto rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D]">
              <table className="w-full min-w-[680px] text-xs sm:text-sm border-collapse text-center">
                <thead>
                  <tr className="bg-[#10243A] dark:bg-[#0B1C2B] text-white font-nav">
                    <th className="py-3 px-3 text-left border-r border-white/15">
                      Marks Range
                    </th>
                    {eightPointGrades.map((g) => (
                      <th
                        key={g.range}
                        className="py-3 px-2 border-r last:border-r-0 border-white/15 text-[#C8A96B]"
                      >
                        {g.range}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] font-semibold text-[#10243A] dark:text-white">
                  <tr>
                    <td className="py-3 px-3 text-left border-r border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs uppercase tracking-wider text-[#687887] dark:text-[#94A3B8]">
                      Grade
                    </td>
                    {eightPointGrades.map((g) => (
                      <td
                        key={g.range}
                        className={`py-3 px-2 border-r last:border-r-0 border-[#E5E0D5] dark:border-[#1E354D] ${
                          g.grade.startsWith("E")
                            ? "text-[#9A7A3A] dark:text-[#C8A96B]"
                            : ""
                        }`}
                      >
                        {g.grade}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <CoScholasticSection />

          {/* Class IX Notes & Compartment Eligibility */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 rounded-[12px] bg-[#F7F4EC]/60 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 sm:p-6 space-y-3">
              <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-white">
                Points to be Noted (Class IX)
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-[#263445] dark:text-[#CBD5E1] leading-relaxed">
                {classIXPoints.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ol>
            </div>

            <div className="rounded-[12px] bg-[#10243A] dark:bg-[#0B1C2B] border border-[#1E354D] p-5 sm:p-6 text-white space-y-3">
              <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-[#C8A96B] block">
                Promotion Policy
              </span>
              <h3 className="font-serif text-lg font-semibold text-white">
                Eligibility for Compartment
              </h3>
              <ol className="list-decimal pl-4 space-y-3 text-sm text-[#CBD5E1] leading-relaxed">
                <li>
                  A student failing in{" "}
                  <strong className="text-white">2 subjects</strong> shall be
                  placed in compartment in those subjects, provided he/she
                  qualifies in all the subjects of Internal Assessments.
                </li>
                <li>
                  A maximum of{" "}
                  <strong className="text-[#C8A96B]">10 marks grace</strong> can
                  be awarded for up to 2 subjects for promotion. A maximum of{" "}
                  <strong className="text-white">5 marks grace</strong> can be
                  awarded for one subject.{" "}
                  <strong className="text-[#C8A96B]">
                    Grace marks and compartment cannot be awarded together
                  </strong>{" "}
                  to a student.
                </li>
              </ol>
            </div>
          </div>
        </section>
      </div>
    </Container>
  );
};

export default Secondary;
