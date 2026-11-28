"use client";
import ActivityDetailModal from "@/app/components/modals/ActivityDetailModal";
import React, { memo } from "react";

const AddClubModal = ({ toggle, setToggle, addInformation }) => {
  return (
    <ActivityDetailModal
      toggle={toggle}
      setToggle={setToggle}
      addInformation={addInformation}
      eyebrow="Club Activity"
      title="Add Club Event & Report"
      nameField="eventName"
      nameLabel="Name of the Event"
      namePlaceholder="e.g. Inter-House Science Exhibition"
      submitLabel="Add Event"
    />
  );
};

export default memo(AddClubModal);
