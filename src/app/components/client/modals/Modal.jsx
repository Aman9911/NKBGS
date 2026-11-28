"use client";
import { memo, useCallback, useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";

const Modal = ({
  isOpen,
  onClose,
  body,
  title,
  subtitle,
  disabled,
  classname = "md:w-4/6 lg:w-3/6 xl:w-2/5",
}) => {
  const [showModal, setShowModal] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
      setShowModal(true);
    } else {
      document.body.classList.remove("overflow-hidden");
      setShowModal(false);
    }
    return () => document.body.classList.remove("overflow-hidden");
  }, [isOpen]);

  const handleClose = useCallback(() => {
    if (disabled) {
      return;
    }
    setShowModal(false);
    setTimeout(() => {
      onClose();
    }, 250);
  }, [disabled, onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || "Dialog"}
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-x-hidden overflow-y-auto bg-[#0B1C2B]/85 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full ${classname} my-auto mx-auto`}
      >
        <div
          className={`transition-all duration-[250ms] ${
            showModal ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <div className="relative flex flex-col w-full max-h-[92vh] rounded-[12px] bg-white dark:bg-[#10243A] shadow-2xl border border-[#E5E0D5] dark:border-[#C8A96B]/45 overflow-hidden">
            {title ? (
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#10243A] dark:bg-[#0B1C2B] border-b border-white/10 shrink-0">
                <div className="min-w-0 flex items-center gap-3">
                  <h3 className="font-serif text-base sm:text-lg font-semibold text-white truncate">
                    {title}
                  </h3>
                  {subtitle && (
                    <span className="hidden sm:inline-flex shrink-0 px-2.5 py-0.5 rounded-full bg-white/10 border border-[#C8A96B]/40 font-nav text-[11px] font-semibold text-[#C8A96B]">
                      {subtitle}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={handleClose}
                  className="shrink-0 w-8 h-8 rounded-[8px] bg-white/10 hover:bg-[#C8A96B] text-[#CBD5E1] hover:text-[#10243A] flex items-center justify-center transition-colors duration-200 cursor-pointer"
                >
                  <IoMdClose size={18} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                aria-label="Close modal"
                onClick={handleClose}
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#10243A] hover:bg-[#C8A96B] text-[#C8A96B] hover:text-[#10243A] border border-[#C8A96B]/50 flex items-center justify-center transition-colors duration-[250ms] cursor-pointer"
              >
                <IoMdClose size={18} />
              </button>
            )}

            <div className="relative p-4 sm:p-5 flex w-full overflow-y-auto">
              {body}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(Modal);
