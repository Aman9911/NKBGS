"use client";
import { memo } from "react";
import Modal from "./Modal";
import imageUploadService from "@/appwrite/imageUploadService";
import ImageSlider from "@/app/components/client/ImageSlider";

const PhotoModal = ({ toggle, setToggle, clickData }) => {
  const onClose = () => {
    setToggle(false);
  };

  const photoCount = clickData?.link?.length || 0;

  const bodyContent = (
    <ImageSlider
      images={
        clickData?.link?.map(
          (img) => imageUploadService.getPreview(img).href
        ) || []
      }
      isAutoplayEnabled={false}
    />
  );

  return (
    <Modal
      disabled={false}
      isOpen={toggle}
      onClose={onClose}
      title={clickData?.title || "Photo Album"}
      subtitle={
        photoCount > 0
          ? `${photoCount} ${photoCount === 1 ? "Photo" : "Photos"}`
          : undefined
      }
      body={bodyContent}
      classname="max-w-5xl"
    />
  );
};

export default memo(PhotoModal);
