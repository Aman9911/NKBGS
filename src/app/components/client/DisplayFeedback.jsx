"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import FeedbackCard from "./FeedbackCard";
import { memo } from "react";

const data = [
  {
    name: "Mohit",
    clas: "XII-B",
    img: "/images/feedback/feed1.png",
    feedback:
      "Thank you for your continuous dedication and effort in providing quality education and fostering a supportive environment for all students to thrive!",
  },
  {
    name: "Rani",
    clas: "XII-A",
    img: "/images/feedback/feed2.png",
    feedback:
      "I truly appreciate the dedication of the teachers. Thank you for creating an inspiring and supportive learning environment!",
  },
  {
    name: "Shivani",
    clas: "XII-C",
    img: "/images/feedback/feed3.png",
    feedback:
      "I truly appreciate the dedication and hard work of the teachers and staff. Thank you for providing a positive and supportive learning environment!",
  },
  {
    name: "Rahul Gupta",
    clas: "XII-C",
    img: "/images/feedback/feed3.png",
    feedback:
      "The mentorship, modern labs, and co-curricular encouragement here have helped me grow with confidence every single year.",
  },
];

const DisplayFeedback = () => {
  return (
    <Swiper
      slidesPerView={1}
      spaceBetween={24}
      breakpoints={{
        640: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
      loop={true}
      pagination={{
        clickable: true,
      }}
      modules={[Pagination, Autoplay, Navigation]}
      className="w-full pb-12"
      autoplay={{
        delay: 3500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
    >
      {data.map((item) => (
        <SwiperSlide key={item.name} className="h-auto">
          <FeedbackCard
            name={item.name}
            clas={item.clas}
            img={item.img}
            feedback={item.feedback}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default memo(DisplayFeedback);
