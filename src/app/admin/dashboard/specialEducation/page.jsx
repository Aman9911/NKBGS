"use client";
import AdminDocumentManager from "@/app/components/AdminDocumentManager";
import specialEducationService from "@/appwrite/appwriteSpecial Education";
import React from "react";

const SpecialEducation = () => {
  return (
    <AdminDocumentManager
      eyebrow="Inclusive Learning"
      uploadTitle="Upload Special Education Document"
      listTitle="Published Special Education Documents"
      fetchItems={() => specialEducationService.getSpecialEducation()}
      createItem={(file) =>
        specialEducationService.createSpecialEducation({
          name: file.name,
          link: file.$id,
          date: file.$createdAt.toLocaleString(),
        })
      }
      deleteItem={(id) => specialEducationService.deleteSpecialEducation(id)}
    />
  );
};

export default SpecialEducation;
