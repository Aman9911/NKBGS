"use client";
import AdminEditorialEditor from "@/app/components/AdminEditorialEditor";
import excursionsService from "@/appwrite/appwriteExcursions";
import React from "react";

const ExcursionsId = ({ params }) => {
  return (
    <AdminEditorialEditor
      id={params.excursionsId}
      eyebrow="Experiential Learning"
      fallbackHeading="Edit Excursion"
      backLabel="Back to Excursions"
      backPath="/admin/dashboard/excursions"
      itemLabel="Excursion"
      fetchById={(docId) => excursionsService.getExcursionsById(docId)}
      updateById={(docId, payload) =>
        excursionsService.updateExcursions(docId, payload)
      }
    />
  );
};

export default ExcursionsId;
