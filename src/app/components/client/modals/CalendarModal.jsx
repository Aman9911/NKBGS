"use client";
import { memo, useEffect, useState } from "react";
import Modal from "./Modal";
import imageUploadService from "@/appwrite/imageUploadService";
import ImageSlider from "@/app/components/client/ImageSlider";
import calendarService from "@/appwrite/appwriteCalendar";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const CalendarModal = ({ toggle, setToggle }) => {
  const [modals, setModals] = useState([]);

  useEffect(() => {
    calendarService
      .getCalendar()
      .then((modal) => {
        if (modal?.documents?.length) {
          const currentMonthIndex = new Date().getMonth();
          const currentMonthName = MONTH_NAMES[currentMonthIndex];
          const currentMonthDataIndex = modal.documents.findIndex(
            (item) => item.name === currentMonthName
          );
          const reorderedData =
            currentMonthDataIndex >= 0
              ? [
                  ...modal.documents.slice(currentMonthDataIndex),
                  ...modal.documents.slice(0, currentMonthDataIndex),
                ]
              : modal.documents;

          setModals(
            reorderedData.map(
              (img) => imageUploadService.getPreview(img.link).href
            )
          );
        }
      })
      .catch((error) => {
        console.error("Failed to fetch calendar:", error);
      });
  }, []);

  const onClose = () => {
    setToggle(false);
  };

  const bodyContent =
    modals.length > 0 ? (
      <ImageSlider images={modals} isAutoplayEnabled={false} />
    ) : (
      <div className="w-full py-16 text-center text-slate-600 dark:text-slate-400">
        <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
          Academic Calendar
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Calendar sheets will be available here shortly.
        </p>
      </div>
    );

  return (
    <Modal
      disabled={false}
      isOpen={toggle}
      onClose={onClose}
      body={bodyContent}
      classname="md:w-[80%] max-w-5xl"
    />
  );
};

export default memo(CalendarModal);
