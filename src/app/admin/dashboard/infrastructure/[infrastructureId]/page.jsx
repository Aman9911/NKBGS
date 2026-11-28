"use client";
import AdminEditorialEditor from "@/app/components/AdminEditorialEditor";
import infrastructureService from "@/appwrite/appwriteInfrastructure";
import React from "react";

const InfrastructureId = ({ params }) => {
  return (
    <AdminEditorialEditor
      id={params.infrastructureId}
      eyebrow="Campus & Facilities"
      fallbackHeading="Edit Facility"
      backLabel="Back to Infrastructure"
      backPath="/admin/dashboard/infrastructure"
      itemLabel="Facility"
      fetchById={(docId) => infrastructureService.getInfrastructureById(docId)}
      updateById={(docId, payload) =>
        infrastructureService.updateInfrastructure(docId, {
          ...payload,
          title: payload.title.toUpperCase(),
        })
      }
    />
  );
};

export default InfrastructureId;
