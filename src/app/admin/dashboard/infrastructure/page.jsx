"use client";
import AdminEditorialManager from "@/app/components/AdminEditorialManager";
import infrastructureService from "@/appwrite/appwriteInfrastructure";
import { BuildingOffice2Icon } from "@heroicons/react/24/outline";
import React from "react";

const InfrastructurePage = () => {
  return (
    <AdminEditorialManager
      eyebrow="Campus & Facilities"
      listTitle="Published Infrastructure Highlights"
      createTitle="Add Campus Facility"
      itemSingular="Facility"
      itemPlural="Facilities"
      searchPlaceholder="Search facilities..."
      addButtonLabel="Add New Facility"
      emptyTitle="No Campus Facilities Added Yet"
      emptySubtitle="Publish laboratories, smart classrooms, libraries, and sports facilities to showcase them across the website."
      emptyCtaLabel="Add First Facility"
      publicHref="/"
      detailBasePath="/admin/dashboard/infrastructure"
      Icon={BuildingOffice2Icon}
      fetchItems={() => infrastructureService.getInfrastructure()}
      createItem={(payload) =>
        infrastructureService.createInfrastructure({
          ...payload,
          title: payload.title.toUpperCase(),
        })
      }
      deleteItem={(id) => infrastructureService.deleteInfrastructure(id)}
    />
  );
};

export default InfrastructurePage;
