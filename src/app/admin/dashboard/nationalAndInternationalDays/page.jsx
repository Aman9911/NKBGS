"use client";
import AdminEditorialManager from "@/app/components/AdminEditorialManager";
import nationalAndInternationalService from "@/appwrite/appwriteNationalAndInternational";
import { CalendarDaysIcon } from "@heroicons/react/24/outline";
import React from "react";

const NationalAndInternationalPage = () => {
  return (
    <AdminEditorialManager
      eyebrow="Cultural & Civic Observances"
      listTitle="National & International Days"
      createTitle="Publish Observance"
      itemSingular="Observance"
      itemPlural="Observances"
      searchPlaceholder="Search observances..."
      addButtonLabel="Add New Observance"
      emptyTitle="No Observances Published Yet"
      emptySubtitle="Publish special assemblies, festivals, and commemorative day celebrations to showcase them on the public website."
      emptyCtaLabel="Add First Observance"
      publicHref="/nationalAndInternationalDays"
      detailBasePath="/admin/dashboard/nationalAndInternationalDays"
      Icon={CalendarDaysIcon}
      fetchItems={() =>
        nationalAndInternationalService.getNationalAndInternational()
      }
      createItem={(payload) =>
        nationalAndInternationalService.createNationalAndInternational(payload)
      }
      deleteItem={(id) =>
        nationalAndInternationalService.deleteNationalAndInternational(id)
      }
    />
  );
};

export default NationalAndInternationalPage;
