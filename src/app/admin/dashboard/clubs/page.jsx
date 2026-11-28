"use client";
import AdminActivityManager from "@/app/components/AdminActivityManager";
import ClubForm from "@/app/components/ClubForm";
import clubService from "@/appwrite/appwriteClub";
import { SparklesIcon } from "@heroicons/react/24/outline";
import React from "react";

const Clubs = () => {
  return (
    <AdminActivityManager
      eyebrow="Co-Curricular Clubs"
      listTitle="Published Student Clubs"
      createTitle="Create New Club"
      itemSingular="Club"
      itemPlural="Clubs"
      badgeSingular="Event"
      badgePlural="Events"
      searchPlaceholder="Search clubs..."
      addButtonLabel="Add New Club"
      emptyTitle="No Student Clubs Added Yet"
      emptySubtitle="Create co-curricular clubs and attach activity reports to showcase them on the Clubs directory."
      emptyCtaLabel="Add First Club"
      publicHref="/clubs"
      detailBasePath="/admin/dashboard/clubs"
      nameField="clubName"
      detailLinkField="clubDetailLink"
      detailTitleField="eventName"
      FormComponent={ClubForm}
      Icon={SparklesIcon}
      fetchItems={() => clubService.getClub()}
      createItem={(payload) => clubService.createClub(payload)}
      createDetail={(payload) => clubService.createClubDetail(payload)}
      deleteItem={(id) => clubService.deleteClub(id)}
      getDetailById={(id) => clubService.getClubDetailById(id)}
      deleteDetail={(id) => clubService.deleteClubDetail(id)}
    />
  );
};

export default Clubs;
