"use client";
import AdminEditorialEditor from "@/app/components/AdminEditorialEditor";
import campusHappeningService from "@/appwrite/appwriteCampusHappening";
import React from "react";

const CampusHappeningId = ({ params }) => {
  return (
    <AdminEditorialEditor
      id={params.campusHappeningId}
      eyebrow="Campus Life"
      fallbackHeading="Edit Campus Happening"
      backLabel="Back to Happenings"
      backPath="/admin/dashboard/campusHappening"
      itemLabel="Campus happening"
      fetchById={(docId) =>
        campusHappeningService.getCampusHappeningById(docId)
      }
      updateById={(docId, payload) =>
        campusHappeningService.updateCampusHappening(docId, payload)
      }
    />
  );
};

export default CampusHappeningId;
