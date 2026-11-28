"use client";
import AdminDocumentManager from "@/app/components/AdminDocumentManager";
import studentEnrichmentService from "@/appwrite/appwriteStudentEnrichment";
import React from "react";

const StudentEnrichmentProgramePage = () => {
  return (
    <AdminDocumentManager
      eyebrow="Beyond Curriculum"
      uploadTitle="Upload Enrichment Circular"
      listTitle="Published Enrichment Documents"
      fetchItems={() => studentEnrichmentService.getStudentEnrichment()}
      createItem={(file) =>
        studentEnrichmentService.createStudentEnrichment({
          name: file.name,
          link: file.$id,
          date: file.$createdAt.toLocaleString(),
        })
      }
      deleteItem={(id) =>
        studentEnrichmentService.deleteStudentEnrichment(id)
      }
    />
  );
};

export default StudentEnrichmentProgramePage;
