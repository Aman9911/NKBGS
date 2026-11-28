"use client";
import { memo } from "react";
import { useForm } from "react-hook-form";
import CbseModalShell, {
  MODAL_INPUT_CLASS,
  MODAL_LABEL_CLASS,
} from "./CbseModalShell";

const SchoolSubjectWiseModal = ({ toggle, setToggle, subject }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: "onBlur" });

  const onClose = () => {
    reset();
    setToggle("subjectWises");
  };

  const onValidSubmit = (data) => {
    subject(data);
    reset();
  };

  return (
    <CbseModalShell
      isOpen={toggle}
      onClose={onClose}
      eyebrow="CBSE Result Entry"
      title="Add Subject-Wise Highest Marks"
    >
      <form onSubmit={handleSubmit(onValidSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="subjectwise-subject" className={MODAL_LABEL_CLASS}>
              Subject
            </label>
            <input
              id="subjectwise-subject"
              type="text"
              placeholder="e.g. Mathematics"
              {...register("subject", { required: "Subject is required" })}
              className={MODAL_INPUT_CLASS}
            />
            {errors.subject && (
              <p className="text-rose-600 dark:text-rose-400 text-xs mt-1 font-medium">
                {errors.subject.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="subjectwise-percentage"
              className={MODAL_LABEL_CLASS}
            >
              Marks / Percentage
            </label>
            <input
              id="subjectwise-percentage"
              type="text"
              placeholder="e.g. 99"
              {...register("percentage", {
                required: "Marks/Percentage is required",
              })}
              className={MODAL_INPUT_CLASS}
            />
            {errors.percentage && (
              <p className="text-rose-600 dark:text-rose-400 text-xs mt-1 font-medium">
                {errors.percentage.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="subjectwise-rollNo" className={MODAL_LABEL_CLASS}>
              Roll No.
            </label>
            <input
              id="subjectwise-rollNo"
              type="text"
              placeholder="e.g. 21604582"
              {...register("rollNo", { required: "Roll number is required" })}
              className={MODAL_INPUT_CLASS}
            />
            {errors.rollNo && (
              <p className="text-rose-600 dark:text-rose-400 text-xs mt-1 font-medium">
                {errors.rollNo.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="subjectwise-studentName"
              className={MODAL_LABEL_CLASS}
            >
              Student Name
            </label>
            <input
              id="subjectwise-studentName"
              type="text"
              placeholder="e.g. Rohan Verma"
              {...register("studentName", {
                required: "Student name is required",
              })}
              className={MODAL_INPUT_CLASS}
            />
            {errors.studentName && (
              <p className="text-rose-600 dark:text-rose-400 text-xs mt-1 font-medium">
                {errors.studentName.message}
              </p>
            )}
          </div>
        </div>

        <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-[#E5E0D5] dark:border-[#1E354D]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white hover:border-[#C8A96B] font-nav text-xs font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-[8px] bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] font-nav text-xs font-semibold shadow-sm transition-colors cursor-pointer"
          >
            Add Entry
          </button>
        </div>
      </form>
    </CbseModalShell>
  );
};

export default memo(SchoolSubjectWiseModal);
