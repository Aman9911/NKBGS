"use client";
import AdminDocumentManager from "@/app/components/AdminDocumentManager";
import atlCornerService from "@/appwrite/appwriteAtlCorner";
import React from "react";

const AtlCornerPage = () => {
  return (
    <AdminDocumentManager
      eyebrow="STEM & Innovation"
      uploadTitle="Upload ATL Corner Document"
      listTitle="Published ATL Documents"
      fetchItems={() => atlCornerService.getAtlCorner()}
      createItem={(file) =>
        atlCornerService.createAtlCorner({
          name: file.name,
          link: file.$id,
          date: file.$createdAt.toLocaleString(),
        })
      }
      deleteItem={(id) => atlCornerService.deleteAtlCorner(id)}
    />
  );
};

export default AtlCornerPage;
