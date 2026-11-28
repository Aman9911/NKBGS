"use client";
import ActivityForm from "@/app/components/ActivityForm";
import AddInformationModal from "@/app/components/modals/AddInformationModal";
import React from "react";

const SportsForm = ({
  onSubmit,
  info,
  setInfo,
  sport,
  isDisabled,
  onCancel,
}) => {
  return (
    <ActivityForm
      onSubmit={onSubmit}
      info={info}
      setInfo={setInfo}
      record={sport}
      isDisabled={isDisabled}
      onCancel={onCancel}
      ModalComponent={AddInformationModal}
      nameField="sportName"
      nameLabel="Sport Name"
      namePlaceholder="e.g. Taekwondo, Volleyball, Chess"
      previewLabel="Live Sport Preview"
      countSingular="Competition"
      countPlural="Competitions"
      sectionTitle="Competitions & Achievements"
      sectionSubtitle="Attach dated tournament records and PDF achievement reports shown on the sport detail page."
      addButtonLabel="Add Competition"
      emptyHint='No competitions added yet. Click "Add Competition" to attach a result PDF.'
      publishLabel="Publish Sport"
    />
  );
};

export default SportsForm;
