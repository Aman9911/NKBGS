"use client";
import AdminDocumentManager from "@/app/components/AdminDocumentManager";
import workshopByPrincipalService from "@/appwrite/appwriteWorkshopByPrincipal";
import React from "react";

const WorkshopByPrincipalPage = () => {
  return (
    <AdminDocumentManager
      eyebrow="Holistic Leadership Series"
      uploadTitle="Upload Principal Workshop Document"
      listTitle="Published Workshop Reports"
      fetchItems={() => workshopByPrincipalService.getWorkshopByPrincipal()}
      createItem={(file) =>
        workshopByPrincipalService.createWorkshopByPrincipal({
          name: file.name,
          link: file.$id,
          date: file.$createdAt.toLocaleString(),
        })
      }
      deleteItem={(id) =>
        workshopByPrincipalService.deleteWorkshopByPrincipal(id)
      }
    />
  );
};

export default WorkshopByPrincipalPage;
