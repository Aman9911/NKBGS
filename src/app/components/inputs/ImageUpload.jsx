"use client";
import {
  CloudArrowUpIcon,
  DocumentTextIcon,
  PhotoIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useId, useRef, useState } from "react";

const ImageUpload = ({
  onChange,
  value,
  visible = false,
  accept,
  disabled = false,
  hint,
  resetKey,
}) => {
  const inputId = useId();
  const inputRef = useRef(null);
  const [selectedName, setSelectedName] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const isPdfOnly =
    Boolean(accept) &&
    accept.toLowerCase().includes("pdf") &&
    !accept.toLowerCase().includes("image");

  const resolvedHint =
    hint ||
    (visible
      ? "SVG, PNG, JPG or GIF (MAX. 800x400px)"
      : isPdfOnly
        ? "Supports PDF documents"
        : accept?.toLowerCase().includes("image")
          ? "Supports PNG, JPG, WEBP, and SVG images"
          : "Supports PNG, JPG, WEBP, and PDF files");

  const emitFile = (file) => {
    if (!file || disabled) return;
    setSelectedName(file.name);
    onChange(file);
  };

  const handleChange = (event) => {
    const file = event.target.files?.[0];
    emitFile(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    const file = event.dataTransfer.files?.[0];
    emitFile(file);
  };

  useEffect(() => {
    onChange(value);
  }, [onChange, value]);

  useEffect(() => {
    if (resetKey !== undefined) {
      setSelectedName("");
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }, [resetKey]);

  const HintIcon = isPdfOnly ? DocumentTextIcon : PhotoIcon;

  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[12px] border-2 border-dashed p-5 transition-all duration-200 ${
          disabled
            ? "border-[#E5E0D5] dark:border-[#1E354D] bg-[#F7F4EC]/40 dark:bg-[#0B1C2B]/60 opacity-75 cursor-not-allowed"
            : isDragging
              ? "border-[#C8A96B] bg-[#C8A96B]/10 cursor-pointer"
              : "border-[#C8A96B]/55 bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] hover:border-[#C8A96B] cursor-pointer"
        }`}
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <span className="w-11 h-11 rounded-[10px] bg-[#10243A] border border-[#C8A96B]/50 text-[#C8A96B] flex items-center justify-center shrink-0">
            <CloudArrowUpIcon className="w-6 h-6" />
          </span>
          <div className="min-w-0">
            <p className="font-nav text-sm font-semibold text-[#10243A] dark:text-white truncate">
              {disabled
                ? "Uploading document..."
                : selectedName
                  ? selectedName
                  : isPdfOnly
                    ? "Drop a PDF file here, or click to browse"
                    : "Drop a file here, or click to browse"}
            </p>
            <p className="text-xs text-[#687887] dark:text-[#94A3B8] mt-0.5 flex items-center gap-1.5">
              <HintIcon className="w-3.5 h-3.5 text-[#C8A96B] shrink-0" />
              <span>{resolvedHint}</span>
            </p>
          </div>
        </div>

        <span className="shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/50 font-nav text-xs font-semibold shadow-sm">
          {disabled ? "Uploading..." : "Choose File"}
        </span>

        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={accept}
          disabled={disabled}
          className="sr-only"
          onChange={handleChange}
        />
      </label>
    </div>
  );
};

export default ImageUpload;
