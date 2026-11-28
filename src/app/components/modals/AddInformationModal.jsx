"use client";
import ActivityDetailModal from "@/app/components/modals/ActivityDetailModal";
import React, { memo } from "react";

const AddInformationModal = ({ toggle, setToggle, addInformation }) => {
  return (
    <ActivityDetailModal
      toggle={toggle}
      setToggle={setToggle}
      addInformation={addInformation}
      eyebrow="Sports Achievement"
      title="Add Competition & Result"
      nameField="competitionName"
      nameLabel="Name of the Competition"
      namePlaceholder="e.g. CBSE Zonal Taekwondo Championship"
      submitLabel="Add Competition"
    />
  );
};

export default memo(AddInformationModal);
