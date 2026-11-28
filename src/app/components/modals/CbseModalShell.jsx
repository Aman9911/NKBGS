"use client";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import React from "react";

export const MODAL_INPUT_CLASS =
  "w-full px-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200";

export const MODAL_LABEL_CLASS =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-1.5";

const CbseModalShell = ({ isOpen, onClose, eyebrow, title, children }) => {
  return (
    <Dialog open={Boolean(isOpen)} onClose={onClose} className="relative z-50">
      <div
        className="fixed inset-0 bg-[#0B1C2B]/70 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />

      <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 flex items-center justify-center">
        <DialogPanel className="w-full max-w-lg rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-2xl overflow-hidden">
          <div className="px-6 py-4 bg-[#F7F4EC]/70 dark:bg-[#0B1C2B]/70 border-b border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-between gap-4">
            <div>
              {eyebrow && (
                <span className="block font-nav text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                  {eyebrow}
                </span>
              )}
              <DialogTitle className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                {title}
              </DialogTitle>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-1.5 rounded-[8px] text-[#687887] hover:text-[#10243A] dark:text-[#94A3B8] dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">{children}</div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default CbseModalShell;
