"use client";
import AdminDocumentManager from "@/app/components/AdminDocumentManager";
import teacherCareService from "@/appwrite/appwriteTeacherCare";
import React from "react";

const TeacherCareAndDevelopmentPage = () => {
  return (
    <AdminDocumentManager
      eyebrow="Faculty Excellence"
      uploadTitle="Upload Training & Workshop Report"
      listTitle="Published Teacher Development Reports"
      fetchItems={() => teacherCareService.getTeacherCare()}
      createItem={(file) =>
        teacherCareService.createTeacherCare({
          name: file.name,
          link: file.$id,
          date: file.$createdAt.toLocaleString(),
        })
      }
      deleteItem={(id) => teacherCareService.deleteTeacherCare(id)}
    />
  );
};

export default TeacherCareAndDevelopmentPage;
