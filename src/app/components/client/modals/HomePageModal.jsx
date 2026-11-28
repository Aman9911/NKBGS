"use client";
import { memo, useEffect, useState } from "react";
import Modal from "./Modal";
import appwriteService from "@/appwrite/config";
import imageUploadService from "@/appwrite/imageUploadService";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { getModalToggle } from "@/store/homePageModalSlice";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

const HomePageModal = () => {
  const [isLoading, setIsLoading] = useState(true);
  const toggle = useSelector((state) => state.modalToggle.toggle);
  const dispatch = useDispatch();
  const [modals, setModals] = useState([]);

  useEffect(() => {
    appwriteService
      .getModal()
      .then((modal) => {
        if (modal?.documents?.length) {
          setModals(
            modal.documents.map(
              (img) => imageUploadService.getPreview(img.image).href
            )
          );
        }
      })
      .catch((error) => {
        console.error("Failed to fetch homepage modal:", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const onClose = () => {
    dispatch(getModalToggle(false));
  };

  if (isLoading || modals.length === 0) {
    return null;
  }

  const bodyContent = (
    <Swiper
      spaceBetween={20}
      centeredSlides={true}
      loop={modals.length > 1}
      slidesPerGroup={1}
      slidesPerView={1}
      autoplay={
        modals.length > 1
          ? {
              delay: 6000,
              disableOnInteraction: false,
            }
          : false
      }
      pagination={{
        clickable: true,
      }}
      navigation={modals.length > 1}
      modules={[Autoplay, Navigation, Pagination]}
      className="w-full"
    >
      {modals.map((image, index) => (
        <SwiperSlide key={`${image}-${index}`}>
          <Image
            src={image}
            alt={`Announcement ${index + 1}`}
            className="w-full max-h-[75vh] rounded-xl object-contain"
            width={1000}
            height={1000}
            quality={100}
            priority={index === 0}
            sizes="(max-width: 768px) 95vw, 60vw"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );

  return (
    <Modal
      disabled={false}
      isOpen={toggle}
      onClose={onClose}
      body={bodyContent}
    />
  );
};

export default memo(HomePageModal);
