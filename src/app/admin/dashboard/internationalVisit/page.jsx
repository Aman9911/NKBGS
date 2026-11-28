"use client";
import AdminEditorialManager from "@/app/components/AdminEditorialManager";
import internationalVisitService from "@/appwrite/appwriteInternationalVisit";
import { GlobeAsiaAustraliaIcon } from "@heroicons/react/24/outline";
import React from "react";

const InternationalVisitPage = () => {
  return (
    <AdminEditorialManager
      eyebrow="Global Exchange"
      listTitle="Published International Visits"
      createTitle="Publish International Visit"
      itemSingular="Visit"
      itemPlural="Visits"
      searchPlaceholder="Search international visits..."
      addButtonLabel="Add New Visit"
      emptyTitle="No International Visits Published Yet"
      emptySubtitle="Publish international exchange programmes and educational tour reports to showcase them on the public website."
      emptyCtaLabel="Add First Visit"
      publicHref="/internationalVisit"
      detailBasePath="/admin/dashboard/internationalVisit"
      Icon={GlobeAsiaAustraliaIcon}
      fetchItems={() => internationalVisitService.getInternationalVisit()}
      createItem={(payload) =>
        internationalVisitService.createInternationalVisit(payload)
      }
      deleteItem={(id) =>
        internationalVisitService.deleteInternationalVisit(id)
      }
    />
  );
};

export default InternationalVisitPage;
