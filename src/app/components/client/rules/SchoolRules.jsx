import React from "react";

const SCHOOL_RULES = [
  "Each student must carry his/her almanac and identity card to school every day.",
  "Students who come to school on their own should reach the school punctually.",
  "Students are not allowed to bring mobile phones or any other electronic gadget to school. If they do so, it will be confiscated and will not be returned back.",
  "Changing of classrooms between periods should be done in an orderly manner and silently. Students should not unnecessarily leave their class at the end of every period.",
  "Students should be habitually clean and always neatly dressed. The school uniform should be worn on all working days and for all school functions. Students who are slovenly dressed or not in uniform will be sent back home along with the parents. Use of hair gel is not allowed. Wearing low waist trousers and skirts is forbidden.",
  "Students who come to school escorted should never leave before their escort arrives. In case of delay, they should report at the school reception.",
  "Students are not allowed to use the school telephone without the permission of the Receptionist. They will not be called to answer phone calls during class hours.",
  "Students using the school bus will maintain discipline in the bus.",
  'The school insists on the following measures to be observed by all the students. Care must be taken to observe the "green rules" in order to maintain clean and green surroundings. That is, school premises will not be littered with disposable tumblers, papers or polythene bags.',
  "Do not spoil plants or pluck flowers.",
  "Students are expected to respect the school property. No student should damage any school furniture, write or draw anything on the walls or in any way damage things belonging to others. Any school property damaged even by accident should be reported at once to the Class Teacher or the Coordinator.",
  "ITLeens should invariably be polite wherever they go. They should always remember that the school is judged by their conduct. They should greet their teachers when they meet them. Bullying and use of foul language are punishable offences.",
  "Students are not allowed to bring any sharp instruments such as knives or any kind of object that can cause injury to others, to the school.",
  "The school is not responsible for goods lost. It is not advisable to bring valuable articles (like expensive watches or fountain pens) to school.",
  {
    text: "No student shall indulge in any of the following practices, namely:",
    subItems: [
      "Writing on the shirts or uniform.",
      "Spitting in or near the school building.",
      "Smoking.",
      "Any form of gambling.",
      "Use of drugs or intoxicants, except on prescription by a registered medical practitioner.",
      "Rowdiness and rude behavior.",
      "Use of violence in any form.",
      "Bursting crackers or throwing colour on one another or painting faces within the school premises.",
    ],
  },
  "A permission card signed by the teacher (incharge of a period) must be carried by a child going to the Medical Room for treatment.",
  "Students will not instigate other co-students or juniors to indulge in any misbehavior or any form of anti-school activity which will bring disrepute to the school and could spoil the career of the concerned student.",
  "Students will not boycott the orders, directions and instructions given to them by the school authorities.",
  "Students using unfair means during examination will face disciplinary action as decided by the school authorities.",
];

const SchoolRules = ({ searchQuery = "" }) => {
  const query = searchQuery.trim().toLowerCase();
  const filtered = SCHOOL_RULES.map((rule, idx) => ({ rule, num: idx + 1 })).filter(
    ({ rule }) => {
      if (!query) return true;
      if (typeof rule === "string") return rule.toLowerCase().includes(query);
      return (
        rule.text.toLowerCase().includes(query) ||
        rule.subItems.some((sub) => sub.toLowerCase().includes(query))
      );
    }
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-white">
            General School Rules
          </h2>
          <p className="text-sm text-[#687887] dark:text-[#8A96A3] mt-1">
            Standards of conduct, punctuality, uniform, and campus etiquette
          </p>
        </div>
        <span className="font-nav text-xs font-semibold uppercase tracking-wider text-[#C8A96B]">
          Showing {filtered.length} of {SCHOOL_RULES.length} guidelines
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center text-[#687887] dark:text-[#CBD5E1]">
          No rules matched &ldquo;{searchQuery}&rdquo;. Try another keyword.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {filtered.map(({ rule, num }) => {
            const isObject = typeof rule === "object";
            return (
              <div
                key={num}
                className={`flex items-start gap-4 p-5 sm:p-6 rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_4px_18px_rgba(16,36,58,0.04)] hover:border-[#C8A96B] transition-colors duration-[250ms] ${
                  isObject ? "md:col-span-2" : ""
                }`}
              >
                <span className="shrink-0 w-9 h-9 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/60 text-[#C8A96B] font-nav text-xs font-semibold flex items-center justify-center">
                  {String(num).padStart(2, "0")}
                </span>
                <div className="text-sm sm:text-[15px] leading-[1.75] text-[#263445] dark:text-[#E5E0D5]">
                  {isObject ? (
                    <>
                      <p className="font-semibold text-[#10243A] dark:text-white">
                        {rule.text}
                      </p>
                      <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 pl-4 list-disc marker:text-[#C8A96B] text-sm text-[#687887] dark:text-[#CBD5E1]">
                        {rule.subItems.map((sub) => (
                          <li key={sub}>{sub}</li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <p>{rule}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SchoolRules;
