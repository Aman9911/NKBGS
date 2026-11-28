"use client";
import ActivityForm from "@/app/components/ActivityForm";
import AddClubModal from "@/app/components/modals/AddClubModal";
import React from "react";

const ClubForm = ({ onSubmit, info, setInfo, club, isDisabled, onCancel }) => {
  return (
    <ActivityForm
      onSubmit={onSubmit}
      info={info}
      setInfo={setInfo}
      record={club}
      isDisabled={isDisabled}
      onCancel={onCancel}
      ModalComponent={AddClubModal}
      nameField="clubName"
      nameLabel="Club Name"
      namePlaceholder="e.g. Science / Eco Club, Literary Club"
      previewLabel="Live Club Preview"
      countSingular="Event"
      countPlural="Events"
      sectionTitle="Club Events & Highlights"
      sectionSubtitle="Attach dated club activities and PDF event reports shown on the club detail page."
      addButtonLabel="Add Event"
      emptyHint='No events added yet. Click "Add Event" to attach an activity PDF.'
      publishLabel="Publish Club"
    />
  );
};

export default ClubForm;
