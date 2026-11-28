"use client";
import AdminDocumentManager from "@/app/components/AdminDocumentManager";
import communityOutreachService from "@/appwrite/appwriteCommunityOutreach";
import React from "react";

const CommunityOutreachProgramPage = () => {
  return (
    <AdminDocumentManager
      eyebrow="Social Responsibility"
      uploadTitle="Upload Outreach Report"
      listTitle="Published Outreach Documents"
      fetchItems={() => communityOutreachService.getCommunityOutreach()}
      createItem={(file) =>
        communityOutreachService.createCommunityOutreach({
          name: file.name,
          link: file.$id,
          date: file.$createdAt.toLocaleString(),
        })
      }
      deleteItem={(id) => communityOutreachService.deleteCommunityOutreach(id)}
    />
  );
};

export default CommunityOutreachProgramPage;
