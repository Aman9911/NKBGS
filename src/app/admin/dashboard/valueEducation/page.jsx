"use client";
import AdminDocumentManager from "@/app/components/AdminDocumentManager";
import valueEducationService from "@/appwrite/appwriteValueEducation";
import React from "react";

const ValueEducation = () => {
  return (
    <AdminDocumentManager
      eyebrow="Character & Ethics"
      uploadTitle="Upload Value Education Document"
      listTitle="Published Value Education Documents"
      fetchItems={() => valueEducationService.getValueEducation()}
      createItem={(file) =>
        valueEducationService.createValueEducation({
          name: file.name,
          link: file.$id,
          date: file.$createdAt.toLocaleString(),
        })
      }
      deleteItem={(id) => valueEducationService.deleteValueEducation(id)}
    />
  );
};

export default ValueEducation;
