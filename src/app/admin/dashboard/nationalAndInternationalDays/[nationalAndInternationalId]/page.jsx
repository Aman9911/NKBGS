"use client";
import AdminEditorialEditor from "@/app/components/AdminEditorialEditor";
import nationalAndInternationalService from "@/appwrite/appwriteNationalAndInternational";
import React from "react";

const NationalAndInternationalId = ({ params }) => {
  return (
    <AdminEditorialEditor
      id={params.nationalAndInternationalId}
      eyebrow="Cultural & Civic Observances"
      fallbackHeading="Edit Observance"
      backLabel="Back to Observances"
      backPath="/admin/dashboard/nationalAndInternationalDays"
      itemLabel="Observance"
      fetchById={(docId) =>
        nationalAndInternationalService.getNationalAndInternationalById(docId)
      }
      updateById={(docId, payload) =>
        nationalAndInternationalService.updateNationalAndInternational(
          docId,
          payload
        )
      }
    />
  );
};

export default NationalAndInternationalId;
