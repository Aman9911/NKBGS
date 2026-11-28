"use client";
import AdminActivityManager from "@/app/components/AdminActivityManager";
import SportsForm from "@/app/components/SportsForm";
import sportService from "@/appwrite/appwriteSport";
import { TrophyIcon } from "@heroicons/react/24/outline";
import React from "react";

const Sports = () => {
  return (
    <AdminActivityManager
      eyebrow="Athletics & Sports"
      listTitle="Published Sports Disciplines"
      createTitle="Add New Sport"
      itemSingular="Sport"
      itemPlural="Sports"
      badgeSingular="Competition"
      badgePlural="Competitions"
      searchPlaceholder="Search sports..."
      addButtonLabel="Add New Sport"
      emptyTitle="No Sports Disciplines Added Yet"
      emptySubtitle="Create sports disciplines and attach competition reports to showcase them on the Sports directory."
      emptyCtaLabel="Add First Sport"
      publicHref="/sports"
      detailBasePath="/admin/dashboard/sports"
      nameField="sportName"
      detailLinkField="sportDetailLink"
      detailTitleField="competitionName"
      FormComponent={SportsForm}
      Icon={TrophyIcon}
      fetchItems={() => sportService.getSport()}
      createItem={(payload) => sportService.createSport(payload)}
      createDetail={(payload) => sportService.createSportDetail(payload)}
      deleteItem={(id) => sportService.deleteSport(id)}
      getDetailById={(id) => sportService.getSportDetailById(id)}
      deleteDetail={(id) => sportService.deleteSportDetail(id)}
    />
  );
};

export default Sports;
