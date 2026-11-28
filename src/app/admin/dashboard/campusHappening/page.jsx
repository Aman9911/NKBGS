"use client";
import AdminEditorialManager from "@/app/components/AdminEditorialManager";
import campusHappeningService from "@/appwrite/appwriteCampusHappening";
import { SparklesIcon } from "@heroicons/react/24/outline";
import React from "react";

const CampusHappeningPage = () => {
  return (
    <AdminEditorialManager
      eyebrow="Campus Life"
      listTitle="Published Campus Happenings"
      createTitle="Publish Campus Happening"
      itemSingular="Story"
      itemPlural="Stories"
      searchPlaceholder="Search happenings..."
      addButtonLabel="Add New Happening"
      emptyTitle="No Campus Happenings Published Yet"
      emptySubtitle="Publish school celebrations, assemblies, and workshops to feature them on the Campus Happenings page."
      emptyCtaLabel="Add First Happening"
      publicHref="/campusHappening"
      detailBasePath="/admin/dashboard/campusHappening"
      Icon={SparklesIcon}
      fetchItems={() => campusHappeningService.getCampusHappening()}
      createItem={(payload) =>
        campusHappeningService.createCampusHappening(payload)
      }
      deleteItem={(id) => campusHappeningService.deleteCampusHappening(id)}
    />
  );
};

export default CampusHappeningPage;
