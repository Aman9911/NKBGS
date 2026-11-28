"use client";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import LuxuryButton from "@/app/components/ui/LuxuryButton";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  IoArrowForward,
  IoCallOutline,
  IoMailOutline,
  IoTimeOutline,
} from "react-icons/io5";

const classes = [
  { value: "", label: "Select class" },
  { value: "Nursery", label: "Nursery" },
  { value: "KG", label: "KG" },
  { value: "I", label: "Class I" },
  { value: "II", label: "Class II" },
  { value: "III", label: "Class III" },
  { value: "IV", label: "Class IV" },
  { value: "V", label: "Class V" },
  { value: "VI", label: "Class VI" },
  { value: "VII", label: "Class VII" },
  { value: "VIII", label: "Class VIII" },
  { value: "IX", label: "Class IX" },
  { value: "X", label: "Class X" },
  { value: "XI", label: "Class XI" },
  { value: "XII", label: "Class XII" },
];

const inputClass =
  "w-full px-4 py-3 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#263445] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-[250ms]";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-2";

const AdmissionEnquiryPage = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await fetch("/api/sendEnquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success(
          "Your enquiry has been sent! Our admissions team will reach out shortly.",
          { position: "top-right" }
        );
        reset();
      } else {
        toast.error("Failed to send message. Please try again later.", {
          position: "top-right",
        });
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred. Please try again.", {
        position: "top-right",
      });
    }
  };

  return (
    <Container>
      <PageHeader
        eyebrow="Admissions"
        title="Admission Enquiry"
        subtitle="Submit your enquiry below and our admissions counsellors will connect with you shortly."
      />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Admissions Guidance Sidebar */}
          <aside className="lg:col-span-4 rounded-[12px] bg-[#10243A] text-white border border-[#C8A96B]/40 shadow-[0_10px_30px_rgba(11,28,43,0.14)] p-6 sm:p-8 space-y-7">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-[1px] w-7 bg-[#C8A96B]" />
                <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                  Admissions Desk
                </span>
              </div>
              <h2 className="font-serif text-2xl font-semibold text-white">
                How Admissions Work
              </h2>
              <p className="mt-2.5 text-sm text-[#E5E0D5]/80 leading-relaxed">
                Begin your child&apos;s journey at N.K. Bagrodia Global School
                in three simple steps.
              </p>
            </div>

            <ol className="space-y-4">
              {[
                {
                  step: "01",
                  title: "Submit Enquiry",
                  desc: "Share student & parent details through this form.",
                },
                {
                  step: "02",
                  title: "Counselling & Campus Visit",
                  desc: "Connect with our admissions office & tour the campus.",
                },
                {
                  step: "03",
                  title: "Registration & Assessment",
                  desc: "Complete documentation and student interaction.",
                },
              ].map((item) => (
                <li key={item.step} className="flex items-start gap-3.5">
                  <span className="shrink-0 w-8 h-8 rounded-[8px] bg-[#0B1C2B] border border-[#C8A96B]/60 text-[#C8A96B] font-nav text-xs font-semibold flex items-center justify-center">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-serif text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#E5E0D5]/75 mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="pt-6 border-t border-[#C8A96B]/25 space-y-3 text-sm">
              <p className="flex items-center gap-2.5 text-white/90">
                <IoCallOutline className="w-4 h-4 text-[#C8A96B] shrink-0" />
                <span>+91-11-42801001, 42801002</span>
              </p>
              <p className="flex items-center gap-2.5 text-white/90">
                <IoMailOutline className="w-4 h-4 text-[#C8A96B] shrink-0" />
                <span>nkbglobalschool@gmail.com</span>
              </p>
              <p className="flex items-center gap-2.5 text-white/90">
                <IoTimeOutline className="w-4 h-4 text-[#C8A96B] shrink-0" />
                <span>Mon – Sat • 8:00 AM – 2:30 PM</span>
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2.5">
              <LuxuryButton
                href="/admissionProcess"
                variant="secondaryDark"
                className="w-full"
              >
                View Admission Process
              </LuxuryButton>
              <LuxuryButton
                href="/preSchoolAdmission"
                variant="secondaryDark"
                className="w-full"
              >
                Pre-School Guidelines
              </LuxuryButton>
            </div>
          </aside>

          {/* Right Form Card */}
          <div className="lg:col-span-8 bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] rounded-[12px] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Section 1: Student Details */}
              <div className="space-y-5">
                <div className="pb-3 border-b border-[#E5E0D5] dark:border-[#1E354D]">
                  <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                    Section 01
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#10243A] dark:text-white mt-0.5">
                    Student Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="studentName" className={labelClass}>
                      Student&apos;s Name <span className="text-[#C8A96B]">*</span>
                    </label>
                    <input
                      id="studentName"
                      type="text"
                      placeholder="Full name of student"
                      className={inputClass}
                      {...register("studentName", {
                        required: "Student's name is required",
                      })}
                    />
                    {errors.studentName && (
                      <p className="text-red-600 dark:text-red-400 text-xs mt-1.5">
                        {errors.studentName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="dob" className={labelClass}>
                      Date of Birth
                    </label>
                    <input
                      id="dob"
                      type="date"
                      className={inputClass}
                      {...register("dob")}
                    />
                  </div>

                  <div>
                    <label htmlFor="classAdmission" className={labelClass}>
                      Class Sought <span className="text-[#C8A96B]">*</span>
                    </label>
                    <select
                      id="classAdmission"
                      className={inputClass}
                      {...register("classAdmission", {
                        required: "Please select a class",
                      })}
                    >
                      {classes.map((option) => (
                        <option key={option.label} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.classAdmission && (
                      <p className="text-red-600 dark:text-red-400 text-xs mt-1.5">
                        {errors.classAdmission.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <span className={labelClass}>Gender</span>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: "Male", value: "male" },
                        { label: "Female", value: "female" },
                      ].map((opt) => (
                        <label
                          key={opt.value}
                          className="flex items-center gap-2.5 px-4 py-3 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] cursor-pointer hover:border-[#C8A96B] transition-colors"
                        >
                          <input
                            type="radio"
                            value={opt.value}
                            className="text-[#10243A] focus:ring-[#C8A96B]"
                            {...register("gender")}
                          />
                          <span className="text-sm font-medium text-[#263445] dark:text-[#E5E0D5]">
                            {opt.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="lastSchoolName" className={labelClass}>
                      Name of Last School Attended
                    </label>
                    <input
                      id="lastSchoolName"
                      type="text"
                      placeholder="Previous school name (if applicable)"
                      className={inputClass}
                      {...register("lastSchoolName")}
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Parent & Contact Details */}
              <div className="space-y-5">
                <div className="pb-3 border-b border-[#E5E0D5] dark:border-[#1E354D]">
                  <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                    Section 02
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#10243A] dark:text-white mt-0.5">
                    Parent &amp; Contact Details
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="motherName" className={labelClass}>
                      Mother&apos;s Name <span className="text-[#C8A96B]">*</span>
                    </label>
                    <input
                      id="motherName"
                      type="text"
                      placeholder="Mother's full name"
                      className={inputClass}
                      {...register("motherName", {
                        required: "Mother's name is required",
                      })}
                    />
                    {errors.motherName && (
                      <p className="text-red-600 dark:text-red-400 text-xs mt-1.5">
                        {errors.motherName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="fatherName" className={labelClass}>
                      Father&apos;s Name <span className="text-[#C8A96B]">*</span>
                    </label>
                    <input
                      id="fatherName"
                      type="text"
                      placeholder="Father's full name"
                      className={inputClass}
                      {...register("fatherName", {
                        required: "Father's name is required",
                      })}
                    />
                    {errors.fatherName && (
                      <p className="text-red-600 dark:text-red-400 text-xs mt-1.5">
                        {errors.fatherName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="mobile" className={labelClass}>
                      Communication Mobile No. <span className="text-[#C8A96B]">*</span>
                    </label>
                    <input
                      id="mobile"
                      type="tel"
                      placeholder="10-digit mobile number"
                      className={inputClass}
                      {...register("mobile", {
                        required: "Mobile number is required",
                        pattern: {
                          value: /^[7-9]\d{9}$/,
                          message: "Please enter a valid 10-digit mobile number",
                        },
                      })}
                    />
                    {errors.mobile && (
                      <p className="text-red-600 dark:text-red-400 text-xs mt-1.5">
                        {errors.mobile.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClass}>
                      E-mail <span className="text-[#C8A96B]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="parent@example.com"
                      className={inputClass}
                      {...register("email", {
                        required: "E-mail is required",
                        pattern: {
                          value: /\b[\w.-]+@[\w.-]+\.\w{2,4}\b/i,
                          message: "Please enter a valid E-mail address",
                        },
                      })}
                    />
                    {errors.email && (
                      <p className="text-red-600 dark:text-red-400 text-xs mt-1.5">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="address" className={labelClass}>
                      Residential Address
                    </label>
                    <input
                      id="address"
                      type="text"
                      placeholder="House no., sector, locality"
                      className={inputClass}
                      {...register("address")}
                    />
                  </div>

                  <div>
                    <label htmlFor="pinCode" className={labelClass}>
                      Pin Code
                    </label>
                    <input
                      id="pinCode"
                      type="text"
                      placeholder="e.g. 110078"
                      className={inputClass}
                      {...register("pinCode")}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <span className={labelClass}>School Transport Required?</span>
                    <div className="grid grid-cols-2 sm:max-w-xs gap-3">
                      {[
                        { label: "Yes", value: "yes" },
                        { label: "No", value: "no" },
                      ].map((opt) => (
                        <label
                          key={opt.value}
                          className="flex items-center gap-2.5 px-4 py-3 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] cursor-pointer hover:border-[#C8A96B] transition-colors"
                        >
                          <input
                            type="radio"
                            value={opt.value}
                            className="text-[#10243A] focus:ring-[#C8A96B]"
                            {...register("transport")}
                          />
                          <span className="text-sm font-medium text-[#263445] dark:text-[#E5E0D5]">
                            {opt.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Comments */}
              <div className="space-y-3">
                <label htmlFor="comments" className={labelClass}>
                  Any Other Comments
                </label>
                <textarea
                  id="comments"
                  rows="3"
                  placeholder="Share any specific questions or requirements..."
                  className={inputClass}
                  {...register("comments")}
                />
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-[#E5E0D5] dark:border-[#1E354D] flex flex-wrap items-center justify-between gap-4">
                <div>
                  {isSubmitSuccessful ? (
                    <p className="font-nav text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      Admission Enquiry sent successfully!
                    </p>
                  ) : (
                    <span className="text-xs text-[#687887] dark:text-[#8A96A3]">
                      Fields marked with * are required.
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="reset"
                    onClick={() => reset()}
                    className="px-6 py-3 rounded-[8px] font-nav text-sm font-semibold border border-[#C8A96B] text-[#10243A] dark:text-white hover:bg-[#C8A96B]/10 transition-all duration-[250ms] cursor-pointer"
                  >
                    Reset
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-[8px] font-nav text-sm font-semibold bg-[#C8A96B] text-[#10243A] hover:bg-[#B59454] disabled:opacity-60 transition-all duration-[250ms] cursor-pointer"
                  >
                    {isSubmitting ? "Sending..." : "Submit Enquiry"}
                    <IoArrowForward className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default AdmissionEnquiryPage;
