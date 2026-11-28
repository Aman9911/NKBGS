"use client";
import ImageUpload from "@/app/components/inputs/ImageUpload";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import React, { Fragment, useState } from "react";
import { Controller, useForm } from "react-hook-form";

const inputClass =
  "w-full px-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-2";

const ActivityDetailModal = ({
  toggle,
  setToggle,
  addInformation,
  eyebrow = "Activity Record",
  title = "Add Event & Report",
  nameField = "eventName",
  nameLabel = "Name of the Event",
  namePlaceholder = "Enter title...",
  submitLabel = "Add Event",
}) => {
  const [fileError, setFileError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    defaultValues: { date: "", [nameField]: "", details: undefined },
  });

  const onClose = () => {
    reset({ date: "", [nameField]: "", details: undefined });
    setFileError("");
    setToggle(false);
  };

  const handleFormSubmit = (data) => {
    if (!(data.details instanceof File)) {
      setFileError("Please attach a PDF circular or report");
      return;
    }
    addInformation({
      date: data.date,
      [nameField]: data[nameField].trim(),
      details: data.details,
    });
    reset({ date: "", [nameField]: "", details: undefined });
    setFileError("");
  };

  return (
    <Transition appear show={Boolean(toggle)} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-[#0B1C2B]/75 backdrop-blur-sm" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-y-auto p-4 flex items-center justify-center">
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <DialogPanel className="w-full max-w-lg rounded-[14px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-2xl overflow-hidden">
              <div className="px-6 py-4 bg-[#10243A] dark:bg-[#0B1C2B] border-b border-white/10 flex items-center justify-between gap-4">
                <div>
                  <span className="block font-nav text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                    {eyebrow}
                  </span>
                  <DialogTitle className="font-serif text-lg font-bold text-white">
                    {title}
                  </DialogTitle>
                </div>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={onClose}
                  className="p-1.5 rounded-[8px] text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <label htmlFor={`modal-${nameField}-date`} className={labelClass}>
                    Date
                  </label>
                  <input
                    id={`modal-${nameField}-date`}
                    type="date"
                    {...register("date", {
                      required: "Date is required",
                    })}
                    className={inputClass}
                  />
                  {errors.date && (
                    <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                      {errors.date.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={`modal-${nameField}`} className={labelClass}>
                    {nameLabel}
                  </label>
                  <input
                    id={`modal-${nameField}`}
                    type="text"
                    placeholder={namePlaceholder}
                    {...register(nameField, {
                      required: `${nameLabel} is required`,
                      validate: (v) =>
                        v.trim().length > 0 || `${nameLabel} cannot be blank`,
                    })}
                    className={inputClass}
                  />
                  {errors[nameField] && (
                    <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                      {errors[nameField].message}
                    </p>
                  )}
                </div>

                <div>
                  <span className={labelClass}>Details Report (PDF)</span>
                  <Controller
                    name="details"
                    control={control}
                    render={({ field: { onChange } }) => (
                      <ImageUpload
                        accept="application/pdf,.pdf"
                        onChange={(file) => {
                          if (file instanceof File) setFileError("");
                          onChange(file);
                        }}
                      />
                    )}
                  />
                  {fileError && (
                    <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                      {fileError}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#E5E0D5] dark:border-[#1E354D]">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmit(handleFormSubmit)}
                    className="px-5 py-2 rounded-[8px] bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] font-nav text-xs font-semibold shadow-sm transition-colors cursor-pointer"
                  >
                    {submitLabel}
                  </button>
                </div>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </Transition>
  );
};

export default ActivityDetailModal;
