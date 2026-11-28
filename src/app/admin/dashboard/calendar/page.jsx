"use client";
import AdminDocumentManager from "@/app/components/AdminDocumentManager";
import calendarService from "@/appwrite/appwriteCalendar";
import imageUploadService from "@/appwrite/imageUploadService";
import React from "react";

const Calendar = () => {
  return (
    <AdminDocumentManager
      eyebrow="Academic Schedule"
      uploadTitle="Upload School Calendar"
      listTitle="Published Calendar Files"
      storageService={imageUploadService}
      useImageBucket
      fetchItems={() => calendarService.getCalendar()}
      createItem={(file) =>
        calendarService.createCalendar({
          name: file.name.split(".")[0],
          link: file.$id,
        })
      }
      deleteItem={(id) => calendarService.deleteCalendar(id)}
    />
  );
};

export default Calendar;
