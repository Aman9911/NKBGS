import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import AcademicWingTabs from "@/app/components/client/AcademicWingTabs";

export const metadata = {
  title: "Senior Secondary",
};

const promotionGuidelines = [
  {
    title: "Passing Standard",
    text: "In order to declare pass, a student must secure at least 33% marks in each of the subjects studied by him/her separately both in Theory and Practical / Project / IA Exam.",
  },
  {
    title: "Compartment Policy",
    text: "If a student has failed to secure at least 33% in theory in one subject, compartment is given in theory only. Same policy applies for practical / project / IA also.",
  },
  {
    title: "Detention Rule (Class XI)",
    text: "A student shall be detained in Class XI if he / she is unable to secure 33% marks separately in both Theory and Practical / Project / IA examinations of two or more than two subjects.",
  },
  {
    title: "Compulsory Appearance",
    text: "It is compulsory for the students to appear in all Examinations / Assessments. However, if a student remains absent on any exam day due to unavoidable circumstances or medical reasons, parents are requested to inform the school reception or mail at the school email ID on the very same day / at the earliest.",
  },
  {
    title: "Retest Eligibility",
    text: "Retest will be conducted only in genuine Medical Emergencies / On Duty cases.",
  },
  {
    title: "Medical / Leave Documentation",
    text: "Any Application / Medical certificate with a request letter should be submitted within three days of the leave taken after which it will not be accepted and the student will be marked absent. No mark, credit or allowance shall be given for the days of the absence.",
  },
  {
    title: "Academic Integrity",
    text: "For a student using unfair means / cheating during any examination, the answer sheet would not be evaluated and the student would be awarded zero in that exam.",
  },
  {
    title: "Minimum Attendance",
    text: "No student shall be allowed to take the Annual Examination unless he/she has completed 75% attendance.",
  },
  {
    title: "Medical Leave Cap",
    text: "In case of long term absenteeism on medical grounds, only 15% of medical leave shall be considered and 60% normal attendance is compulsory as per CBSE attendance bye laws.",
  },
];

const practicalSubjects = [
  {
    subjects:
      "Physics, Chemistry, Biology, Psychology, Physical Education, Geography, Home Science, and Computer Science",
    midMax: ["Theory - 70", "Practical - 30"],
    midWeight: ["Theory - 20", "Practical - 10"],
    annualMax: ["Theory - 70", "Practical - 30"],
    annualWeight: ["Theory - 50", "Practical - 20"],
    overall: ["Theory - 70", "Practical - 30"],
  },
  {
    subjects: "Painting",
    midMax: ["Theory - 30", "Practical - 70"],
    midWeight: ["Theory - 10", "Practical - 20"],
    annualMax: ["Theory - 30", "Practical - 70"],
    annualWeight: ["Theory - 20", "Practical - 50"],
    overall: ["Theory - 30", "Practical - 70"],
  },
  {
    subjects: "Fashion Studies and Web Application",
    midMax: ["Theory - 60", "Practical - 40"],
    midWeight: ["Theory - 20", "Practical - 15"],
    annualMax: ["Theory - 60", "Practical - 40"],
    annualWeight: ["Theory - 40", "Practical - 25"],
    overall: ["Theory - 60", "Practical - 40"],
  },
  {
    subjects: "Yoga",
    midMax: ["Theory - 50", "Practical - 50"],
    midWeight: ["Theory - 20", "Practical - 20"],
    annualMax: ["Theory - 50", "Practical - 50"],
    annualWeight: ["Theory - 30", "Practical - 30"],
    overall: ["Theory - 50", "Practical - 50"],
  },
];

const projectSubjects = [
  {
    subjects:
      "English, Maths, Accounts, Business Studies, Political Science, Legal Studies, Sociology, History and Economics",
    midMax: ["Theory - 80", "Project / IA - 20"],
    midWeight: ["Theory - 30", "Project / IA - 10"],
    annualMax: ["Theory - 80", "Project / IA - 20"],
    annualWeight: ["Theory - 50", "Project / IA - 10"],
    overall: ["Theory - 80", "Project / IA - 20"],
  },
  {
    subjects: "Entrepreneurship",
    midMax: ["Theory - 70", "Project / IA - 30"],
    midWeight: ["Theory - 20", "Project / IA - 10"],
    annualMax: ["Theory - 70", "Project / IA - 30"],
    annualWeight: ["Theory - 50", "Project / IA - 20"],
    overall: ["Theory - 70", "Project / IA - 30"],
  },
];

const WeightageTable = ({ title, badge, columnLabel, rows }) => (
  <div className="space-y-3">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h3 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
        {title}
      </h3>
      <span className="font-nav text-xs font-medium px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B] border border-[#E5E0D5] dark:border-[#1E354D]">
        {badge}
      </span>
    </div>
    <div className="overflow-x-auto rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D]">
      <table className="w-full min-w-[780px] text-xs sm:text-sm border-collapse">
        <thead>
          <tr className="bg-[#10243A] dark:bg-[#0B1C2B] text-white font-nav">
            <th
              rowSpan={2}
              className="py-3 px-4 text-left border-b border-r border-white/15 w-[34%]"
            >
              {columnLabel}
            </th>
            <th
              colSpan={2}
              className="py-2.5 px-3 text-center border-b border-r border-white/15 text-[#C8A96B]"
            >
              Mid Term Examination
            </th>
            <th
              colSpan={2}
              className="py-2.5 px-3 text-center border-b border-r border-white/15 text-[#C8A96B]"
            >
              Annual Examination
            </th>
            <th rowSpan={2} className="py-3 px-3 text-center border-b">
              Overall (A+B)
            </th>
          </tr>
          <tr className="bg-[#16304B] dark:bg-[#0E2235] text-[#E2E8F0] text-xs text-center font-nav">
            <th className="py-2 px-3 border-b border-r border-white/15">
              Maximum Marks
            </th>
            <th className="py-2 px-3 border-b border-r border-white/15 text-[#C8A96B]">
              Weightage (A)
            </th>
            <th className="py-2 px-3 border-b border-r border-white/15">
              Maximum Marks
            </th>
            <th className="py-2 px-3 border-b border-r border-white/15 text-[#C8A96B]">
              Weightage (B)
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D] bg-white dark:bg-[#10243A]">
          {rows.map((row) => (
            <tr
              key={row.subjects}
              className="hover:bg-[#F7F4EC]/50 dark:hover:bg-[#0B1C2B]/40 transition-colors"
            >
              <td className="py-3.5 px-4 font-semibold text-[#10243A] dark:text-white border-r border-[#E5E0D5] dark:border-[#1E354D]">
                {row.subjects}
              </td>
              <td className="py-3.5 px-3 text-center text-[#263445] dark:text-[#CBD5E1] border-r border-[#E5E0D5] dark:border-[#1E354D] space-y-1">
                {row.midMax.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </td>
              <td className="py-3.5 px-3 text-center font-semibold text-[#10243A] dark:text-[#C8A96B] border-r border-[#E5E0D5] dark:border-[#1E354D] space-y-1">
                {row.midWeight.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </td>
              <td className="py-3.5 px-3 text-center text-[#263445] dark:text-[#CBD5E1] border-r border-[#E5E0D5] dark:border-[#1E354D] space-y-1">
                {row.annualMax.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </td>
              <td className="py-3.5 px-3 text-center font-semibold text-[#10243A] dark:text-[#C8A96B] border-r border-[#E5E0D5] dark:border-[#1E354D] space-y-1">
                {row.annualWeight.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </td>
              <td className="py-3.5 px-3 text-center font-bold bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] text-[#10243A] dark:text-white space-y-1">
                {row.overall.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const SeniorSecondary = () => {
  return (
    <Container>
      <PageHeader
        eyebrow="Academic Wing"
        title="Senior Secondary — Assessment &amp; Promotion Criteria"
        subtitle="Class XI &amp; XII promotion guidelines and weightage distribution"
      />
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
        <AcademicWingTabs />

        {/* Key Policy Summary Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-[12px] bg-[#10243A] dark:bg-[#0B1C2B] text-white p-6 border border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)]">
            <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-[#C8A96B]">
              Minimum Qualifying Marks
            </span>
            <div className="font-serif text-3xl font-bold text-white mt-1">
              33% Separately
            </div>
            <p className="text-xs sm:text-sm text-[#CBD5E1] mt-2 leading-relaxed">
              Required in each subject separately in both Theory and Practical /
              Project / IA Exam.
            </p>
          </div>

          <div className="rounded-[12px] bg-white dark:bg-[#10243A] p-6 border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)]">
            <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-[#B59454]">
              Compartment &amp; Detention
            </span>
            <div className="font-serif text-2xl font-bold text-[#10243A] dark:text-white mt-1">
              1 Subject Compartment
            </div>
            <p className="text-xs sm:text-sm text-[#263445] dark:text-[#CBD5E1] mt-2 leading-relaxed">
              Compartment is granted in 1 failed component; failing in 2 or more
              subjects results in detention in Class XI.
            </p>
          </div>

          <div className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] p-6 border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)]">
            <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-[#B59454]">
              CBSE Attendance Mandate
            </span>
            <div className="font-serif text-3xl font-bold text-[#10243A] dark:text-white mt-1">
              75% Attendance
            </div>
            <p className="text-xs sm:text-sm text-[#263445] dark:text-[#CBD5E1] mt-2 leading-relaxed">
              60% normal attendance is compulsory (max 15% medical leave), with
              requests submitted within 3 days.
            </p>
          </div>
        </div>

        {/* Promotion Rules Grid */}
        <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10 space-y-6">
          <div className="border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="font-nav text-xs uppercase tracking-[0.18em] text-[#C8A96B] font-semibold">
                CBSE Guidelines · Classes XI &amp; XII
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#10243A] dark:text-white mt-1">
                General Promotion &amp; Examination Rules
              </h2>
            </div>
            <span className="font-nav text-xs font-medium px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B] border border-[#E5E0D5] dark:border-[#1E354D]">
              9 Core Guidelines
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {promotionGuidelines.map((rule, index) => (
              <div
                key={rule.title}
                className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-nav text-xs font-bold text-[#C8A96B]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8A96B]" />
                </div>
                <h3 className="font-serif text-base font-bold text-[#10243A] dark:text-white">
                  {rule.title}
                </h3>
                <p className="text-sm text-[#263445] dark:text-[#CBD5E1] leading-relaxed">
                  {rule.text}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-[10px] bg-[#10243A] dark:bg-[#0B1C2B] border border-[#1E354D] px-5 py-4 text-sm sm:text-base text-white flex items-start gap-3">
            <span className="font-nav text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#C8A96B] text-[#10243A] shrink-0 mt-0.5">
              NOTE
            </span>
            <p className="leading-relaxed">
              In case a student wishes to take up a{" "}
              <strong className="text-[#C8A96B]">
                Sixth (additional) subject in Class XII
              </strong>
              , it is mandatory for him/her to pass the{" "}
              <strong className="underline">Mid Term Examination</strong> of
              that subject with{" "}
              <strong className="text-[#C8A96B]">
                at least 33% in Class XI
              </strong>
              .
            </p>
          </div>
        </section>

        {/* Weightage Tables Card */}
        <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10 space-y-8">
          <div className="border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
            <span className="font-nav text-xs uppercase tracking-[0.18em] text-[#C8A96B] font-semibold">
              Marks Distribution
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#10243A] dark:text-white mt-1">
              Weightage Calculation for Promotion
            </h2>
          </div>

          <WeightageTable
            title="1. Subjects Involving Practical Examination"
            badge="Practical Streams"
            columnLabel="Subjects involving Practical"
            rows={practicalSubjects}
          />

          <WeightageTable
            title="2. Subjects Involving Project / Internal Assessment (IA)"
            badge="Project / IA Streams"
            columnLabel="Subjects involving Project/Internal Assessment (IA)"
            rows={projectSubjects}
          />
        </section>
      </div>
    </Container>
  );
};

export default SeniorSecondary;
