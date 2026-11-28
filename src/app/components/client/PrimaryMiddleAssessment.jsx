import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import AcademicWingTabs from "@/app/components/client/AcademicWingTabs";
import {
  IoCheckmarkCircleOutline,
  IoInformationCircleOutline,
} from "react-icons/io5";

const IA_PARAMETERS = [
  {
    num: "02",
    title: "Subject Enrichment",
    marks: "5 Marks",
    desc: "These are subject specific application activities aimed at enrichment of the understanding and skill development.",
  },
  {
    num: "03",
    title: "Project Based Activities",
    marks: "5 Marks",
    desc: "These activities facilitate the development of key skills like Identification of Problems, Logical Thinking, Creativity, Inference Making and Problem Solving in real world.",
  },
  {
    num: "04",
    title: "Portfolio",
    marks: "5 Marks",
    desc: "It is a collection of students’ work representing a selection of performances that is assembled over time and describes the students’ efforts, progress, growth & achievements in key areas.",
  },
  {
    num: "05",
    title: "Multiple Assessments",
    marks: "5 Marks",
    desc: "It is aimed at evaluating the performance of the students more comprehensively and provide flexibility to use multiple and diverse techniques to assess them.",
  },
  {
    num: "06",
    title: "Periodic Tests",
    marks: "5 Marks",
    desc: "The pattern of Periodic Tests will be same as the Term End Examination. One Periodic Test will be conducted in each Term for 20 marks.",
  },
];

const PrimaryMiddleAssessment = ({
  wingTitle,
  subtitle,
  classLabel,
  noteText,
}) => {
  return (
    <Container>
      <PageHeader
        eyebrow="Academic Wing"
        title={wingTitle}
        subtitle={subtitle}
      />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        <AcademicWingTabs />

        {/* Section 1: Assessment Structure & Weightage */}
        <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
            <div>
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                {classLabel} Framework
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-white mt-0.5">
                Assessment Weightage Overview
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-[6px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#C8A96B]/40 font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                Internal: 30 Marks
              </span>
              <span className="px-3 py-1 rounded-[6px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#C8A96B]/40 font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                Term End: 70 Marks
              </span>
              <span className="px-3 py-1 rounded-[6px] bg-[#10243A] border border-[#C8A96B] font-nav text-xs font-semibold text-[#C8A96B]">
                Total: 100 Marks
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1] leading-relaxed">
            Guidelines of Examination and Promotion for {classLabel} have been
            issued by the Directorate of Education, Delhi. Regular assessment of
            students is conducted throughout the Academic Session as per the
            weightage below:
          </p>

          <div className="overflow-x-auto rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D]">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-[#10243A] text-[#C8A96B] font-nav">
                <tr className="text-center border-b border-[#C8A96B]/40">
                  <th colSpan={7} className="px-3 py-3 font-semibold border-r border-[#C8A96B]/30">
                    Internal Assessment
                  </th>
                  <th className="px-3 py-3 font-semibold border-r border-[#C8A96B]/30">
                    Total (IA)
                  </th>
                  <th colSpan={2} className="px-3 py-3 font-semibold border-r border-[#C8A96B]/30">
                    Term End Examination
                  </th>
                  <th className="px-3 py-3 font-semibold border-r border-[#C8A96B]/30">
                    Total (WA)
                  </th>
                  <th className="px-3 py-3 font-semibold">Total</th>
                </tr>
              </thead>
              <tbody className="text-center divide-y divide-[#E5E0D5] dark:divide-[#1E354D] text-[#263445] dark:text-[#E5E0D5]">
                <tr className="bg-[#F7F4EC]/60 dark:bg-[#0B1C2B]/60 font-medium">
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]" />
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                    Attendance of Student (A)
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                    Subject Enrichment (B)
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                    Project Based Activities (C)
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                    Portfolio (D)
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                    Multiple Assessment (E)
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                    Periodic Test (F)
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D] font-semibold">
                    A+B+C+D+E+F
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                    Mid Term Examination (G)
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">
                    Annual Examination (H)
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D] font-semibold">
                    G+H
                  </td>
                  <td className="px-2.5 py-3 font-semibold text-[#10243A] dark:text-[#C8A96B]">
                    IA+WA
                  </td>
                </tr>
                <tr className="font-semibold">
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D] bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B]">
                    Weightage
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">5</td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">5</td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">5</td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">5</td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">5</td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">5</td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-[#C8A96B]">
                    30
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">20</td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]">50</td>
                  <td className="px-2.5 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-[#C8A96B]">
                    70
                  </td>
                  <td className="px-2.5 py-3 bg-[#10243A] text-[#C8A96B]">100</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ul className="space-y-2.5 pt-2">
            {[
              "Mid Term and Annual Examination will be conducted for 50 marks each.",
              "Question papers for the Mid Term Examinations will be set out of the syllabus of the First Term.",
              "Question papers for the Annual Examinations will be set out of the syllabus of the Second Term only.",
            ].map((note) => (
              <li
                key={note}
                className="flex items-start gap-2.5 text-sm text-[#263445] dark:text-[#E5E0D5]"
              >
                <IoCheckmarkCircleOutline className="w-4 h-4 text-[#C8A96B] shrink-0 mt-0.5" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Section 2: Parameters of Internal Assessment */}
        <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10 space-y-6">
          <div className="pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
            <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              30 Marks Breakdown
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-white mt-0.5">
              Parameters of Internal Assessment
            </h2>
          </div>

          <div className="p-5 sm:p-6 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/60 text-[#C8A96B] font-nav text-xs font-semibold flex items-center justify-center">
                  01
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#10243A] dark:text-white">
                  Attendance of Student
                </h3>
              </div>
              <span className="px-3 py-1 rounded-[6px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold">
                5 Marks
              </span>
            </div>

            <div className="overflow-x-auto rounded-[8px] border border-[#E5E0D5] dark:border-[#1E354D] bg-white dark:bg-[#10243A]">
              <table className="min-w-full text-xs sm:text-sm text-center">
                <thead className="bg-[#10243A] text-[#C8A96B] font-nav">
                  <tr>
                    <th className="px-3 py-2.5 font-semibold border-r border-[#C8A96B]/30">
                      Attendance Range (%)
                    </th>
                    <th className="px-3 py-2.5 font-semibold border-r border-[#C8A96B]/30">96–100</th>
                    <th className="px-3 py-2.5 font-semibold border-r border-[#C8A96B]/30">91–95</th>
                    <th className="px-3 py-2.5 font-semibold border-r border-[#C8A96B]/30">86–90</th>
                    <th className="px-3 py-2.5 font-semibold border-r border-[#C8A96B]/30">81–85</th>
                    <th className="px-3 py-2.5 font-semibold border-r border-[#C8A96B]/30">76–80</th>
                    <th className="px-3 py-2.5 font-semibold">Up to 75</th>
                  </tr>
                </thead>
                <tbody className="text-[#263445] dark:text-[#E5E0D5] font-medium">
                  <tr>
                    <td className="px-3 py-2.5 font-semibold border-r border-[#E5E0D5] dark:border-[#1E354D]">
                      Marks
                    </td>
                    <td className="px-3 py-2.5 border-r border-[#E5E0D5] dark:border-[#1E354D]">5</td>
                    <td className="px-3 py-2.5 border-r border-[#E5E0D5] dark:border-[#1E354D]">4</td>
                    <td className="px-3 py-2.5 border-r border-[#E5E0D5] dark:border-[#1E354D]">3</td>
                    <td className="px-3 py-2.5 border-r border-[#E5E0D5] dark:border-[#1E354D]">2</td>
                    <td className="px-3 py-2.5 border-r border-[#E5E0D5] dark:border-[#1E354D]">1</td>
                    <td className="px-3 py-2.5 font-semibold">NIL</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {IA_PARAMETERS.map((param) => (
              <div
                key={param.num}
                className="p-5 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/60 text-[#C8A96B] font-nav text-xs font-semibold flex items-center justify-center">
                      {param.num}
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-white">
                      {param.title}
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-[6px] bg-[#10243A] text-[#C8A96B] font-nav text-[11px] font-semibold">
                    {param.marks}
                  </span>
                </div>
                <p className="text-sm text-[#687887] dark:text-[#CBD5E1] leading-relaxed">
                  {param.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="p-5 sm:p-6 rounded-[10px] bg-[#10243A] text-white border border-[#C8A96B]/40 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-1.5">
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                Holistic Development
              </span>
              <h3 className="font-serif text-xl font-semibold text-white">
                Co-Scholastic Areas (3-Point Grading Scale)
              </h3>
              <p className="text-sm text-[#E5E0D5]/80 max-w-2xl leading-relaxed">
                Physical Education / Yoga / Health &amp; Well Being / Self-Defence,
                Work Education / SUPW, Art / Craft Education, and Social &amp; Emotional Skills.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {["A = Outstanding", "B = Very Good", "C = Fair"].map((grade) => (
                <span
                  key={grade}
                  className="px-3.5 py-1.5 rounded-[8px] bg-[#0B1C2B] border border-[#C8A96B]/50 font-nav text-xs font-semibold text-[#C8A96B]"
                >
                  {grade}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: General Guidelines */}
        <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10 space-y-6">
          <div className="pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
            <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              Promotion &amp; Examination Policy
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-white mt-0.5">
              General Guidelines
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 sm:p-6 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] space-y-3">
              <h3 className="font-serif text-xl font-semibold text-[#10243A] dark:text-white">
                Passing Criteria
              </h3>
              <div className="w-8 h-[2px] bg-[#C8A96B]" />
              <ol className="list-decimal pl-5 space-y-2 text-sm leading-relaxed text-[#263445] dark:text-[#E5E0D5] marker:text-[#C8A96B] marker:font-semibold">
                <li>
                  In order to be declared &ldquo;Pass&rdquo; at the end of the session for promotion to the next higher class, a student must secure at least 33% marks in each subject studied during the session.
                </li>
                <li>
                  Promotion to the next higher class is also subject to securing a minimum of 25% of marks in Mid Term + Annual Examination.
                </li>
                <li>
                  Grace Marks up to a maximum of 10 marks in all (not more than 5 marks in one subject) may be awarded to reach the minimum required 33% in each subject, provided at least 25% marks are secured in Mid Term + Annual Examination.
                </li>
                <li>
                  Students entitled for Grace Marks will be declared &lsquo;Promoted&rsquo; at the end of the session.
                </li>
              </ol>
            </div>

            <div className="p-5 sm:p-6 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] space-y-3">
              <h3 className="font-serif text-xl font-semibold text-[#10243A] dark:text-white">
                Re-Examination
              </h3>
              <div className="w-8 h-[2px] bg-[#C8A96B]" />
              <ol className="list-decimal pl-5 space-y-2 text-sm leading-relaxed text-[#263445] dark:text-[#E5E0D5] marker:text-[#C8A96B] marker:font-semibold">
                <li>
                  A candidate who appears in Annual Examination can be declared eligible for appearing for the Re-Examination in all the failing subject(s).
                </li>
                <li>
                  Re-Examination will be conducted on the same syllabus and pattern of Annual Examination.
                </li>
                <li>
                  Marks obtained in Internal Assessment will be carried forward and added with the marks obtained by the student in the Re-Examination.
                </li>
                <li>
                  In order to be declared &ldquo;Pass&rdquo; in Re-Examination a student will have to secure at least 25% marks in the subject(s) in which he/she has taken the Re-Examination.
                </li>
              </ol>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] space-y-2">
              <h4 className="font-serif text-base font-semibold text-[#10243A] dark:text-white">
                Criteria For Essential Repeat (ER)
              </h4>
              <p className="text-sm text-[#687887] dark:text-[#CBD5E1] leading-relaxed">
                If a student does not secure at least 25% marks in the subject(s) in Re-Examination or does not appear in Re-Examination, he/she will be placed in &ldquo;Essential Repeat&rdquo;.
              </p>
            </div>

            <div className="p-5 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] space-y-2">
              <h4 className="font-serif text-base font-semibold text-[#10243A] dark:text-white">
                Absence During Examination
              </h4>
              <p className="text-sm text-[#687887] dark:text-[#CBD5E1] leading-relaxed">
                Absence without a medical certificate (submitted within three working days) will be considered wilful absence and no mark, credit, or allowance will be given.
              </p>
            </div>

            <div className="p-5 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] space-y-2">
              <h4 className="font-serif text-base font-semibold text-[#10243A] dark:text-white">
                Attendance Criteria
              </h4>
              <p className="text-sm text-[#687887] dark:text-[#CBD5E1] leading-relaxed">
                A student will not be eligible to appear in the Annual Examination unless he/she has completed at least 75% actual attendance of the total attendance.
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-white">
              Points to be Noted
            </h3>
            <ol className="list-decimal pl-5 space-y-2 text-sm leading-relaxed text-[#263445] dark:text-[#E5E0D5] marker:text-[#C8A96B] marker:font-semibold">
              <li>
                It is compulsory for the students to appear in all Assessments. However, if a student remains absent on any Assessment Day due to unavoidable circumstances or medical reasons, parents are requested to inform the school reception or mail at the school email ID on the very same day at the earliest.
              </li>
              <li>
                Re-Examination will be conducted only in the case of genuine Medical Emergencies / On Duty / marriage in first relation. In case of marriage prior approval is must (a copy of wedding card to be attached).
              </li>
              <li>
                Any Application / Medical certificate with a request letter should be submitted within one week of the leave taken, after which it will not be accepted and the student will be marked absent and awarded Zero.
              </li>
            </ol>
          </div>

          <div className="p-4 sm:p-5 rounded-[10px] bg-[#10243A] border border-[#C8A96B]/45 text-white flex items-center gap-3">
            <IoInformationCircleOutline className="w-5 h-5 text-[#C8A96B] shrink-0" />
            <p className="text-sm leading-relaxed">
              <span className="font-nav font-semibold text-[#C8A96B] uppercase tracking-wider mr-2">
                Note:
              </span>
              {noteText}
            </p>
          </div>
        </section>
      </div>
    </Container>
  );
};

export default PrimaryMiddleAssessment;
