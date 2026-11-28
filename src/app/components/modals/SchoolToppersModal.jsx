"use client";
import ImageUpload from "@/app/components/inputs/ImageUpload";
import { memo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import CbseModalShell, {
  MODAL_INPUT_CLASS,
  MODAL_LABEL_CLASS,
} from "./CbseModalShell";

const SchoolToppersModal = ({ toggle, setToggle, schoolTopper }) => {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({ mode: "onBlur" });
  const [uploadKey, setUploadKey] = useState(0);

  const onClose = () => {
    reset();
    setUploadKey((k) => k + 1);
    setToggle("toppers");
  };

  const onValidSubmit = (data) => {
    schoolTopper(data);
    reset();
    setUploadKey((k) => k + 1);
  };

  return (
    <CbseModalShell
      isOpen={toggle}
      onClose={onClose}
      eyebrow="CBSE Result Entry"
      title="Add School Topper"
    >
      <form onSubmit={handleSubmit(onValidSubmit)} className="space-y-4">
        <div>
          <label htmlFor="topper-name" className={MODAL_LABEL_CLASS}>
            Student Name
          </label>
          <input
            id="topper-name"
            type="text"
            placeholder="e.g. Saachi Verma"
            {...register("name", { required: "Student name is required" })}
            className={MODAL_INPUT_CLASS}
          />
          {errors.name && (
            <p className="text-rose-600 dark:text-rose-400 text-xs mt-1 font-medium">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="topper-heading1" className={MODAL_LABEL_CLASS}>
              Heading 1
            </label>
            <input
              id="topper-heading1"
              type="text"
              placeholder="e.g. Stream / Rank"
              {...register("heading1")}
              className={MODAL_INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="topper-heading2" className={MODAL_LABEL_CLASS}>
              Heading 2
            </label>
            <input
              id="topper-heading2"
              type="text"
              placeholder="Optional subtitle"
              {...register("heading2")}
              className={MODAL_INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label htmlFor="topper-percentage" className={MODAL_LABEL_CLASS}>
            Percentage
          </label>
          <input
            id="topper-percentage"
            type="text"
            placeholder="e.g. 98.6%"
            {...register("percentage", { required: "Percentage is required" })}
            className={MODAL_INPUT_CLASS}
          />
          {errors.percentage && (
            <p className="text-rose-600 dark:text-rose-400 text-xs mt-1 font-medium">
              {errors.percentage.message}
            </p>
          )}
        </div>

        <div>
          <span className={MODAL_LABEL_CLASS}>Student Photo</span>
          <Controller
            name="photo"
            control={control}
            render={({ field: { onChange } }) => (
              <ImageUpload
                key={uploadKey}
                onChange={onChange}
                accept="image/*"
                visible
              />
            )}
          />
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
            Add Topper
          </button>
        </div>
      </form>
    </CbseModalShell>
  );
};

export default memo(SchoolToppersModal);
