"use client";
import AdminEditorialEditor from "@/app/components/AdminEditorialEditor";
import internationalVisitService from "@/appwrite/appwriteInternationalVisit";
import React from "react";

const InternationalVisitId = ({ params }) => {
  return (
    <AdminEditorialEditor
      id={params.internationalVisitId}
      eyebrow="Global Exchange"
      fallbackHeading="Edit International Visit"
      backLabel="Back to Visits"
      backPath="/admin/dashboard/internationalVisit"
      itemLabel="International visit"
      fetchById={(docId) =>
        internationalVisitService.getInternationalVisitById(docId)
      }
      updateById={(docId, payload) =>
        internationalVisitService.updateInternationalVisit(docId, payload)
      }
    />
  );
};

export default InternationalVisitId;
