"use client";
import AdminEditorialManager from "@/app/components/AdminEditorialManager";
import excursionsService from "@/appwrite/appwriteExcursions";
import { GlobeAltIcon } from "@heroicons/react/24/outline";
import React from "react";

const ExcursionsPage = () => {
  return (
    <AdminEditorialManager
      eyebrow="Experiential Learning"
      listTitle="Published Educational Excursions"
      createTitle="Publish Excursion Story"
      itemSingular="Excursion"
      itemPlural="Excursions"
      searchPlaceholder="Search excursions..."
      addButtonLabel="Add New Excursion"
      emptyTitle="No Excursions Published Yet"
      emptySubtitle="Publish educational trips, field visits, and cultural excursions to showcase them on the Excursions page."
      emptyCtaLabel="Add First Excursion"
      publicHref="/excursions"
      detailBasePath="/admin/dashboard/excursions"
      Icon={GlobeAltIcon}
      fetchItems={() => excursionsService.getExcursions()}
      createItem={(payload) => excursionsService.createExcursions(payload)}
      deleteItem={(id) => excursionsService.deleteExcursions(id)}
    />
  );
};

export default ExcursionsPage;
