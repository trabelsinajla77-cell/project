"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectCoverflow } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

export default function SliderPremium() {
  const images = [
    "/images/products/drone-airview.png",
    "/images/products/fittrack.png",
    "/images/products/galaxy-x12.png",
    "/images/products/keyboard-rgb.png",
    "/images/products/maxsound.png",
    "/images/products/probook-15.png",
  ];

  return (
    <div className="w-full max-w-6xl mx-auto">
      <Swiper
        key="premium-slider"               // <—— Le correctif crucial
        modules={[Pagination, Autoplay, EffectCoverflow]}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView="auto"
        coverflowEffect={{
          rotate: 20,
          stretch: 0,
          depth: 180,
          modifier: 1,
          slideShadows: true,
        }}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="rounded-3xl shadow-2xl"
      >
        {images.map((img, i) => (
          <SwiperSlide
            key={i}
            className="w-72 md:w-96 h-60 md:h-72 rounded-3xl overflow-hidden"
          >
            <img
              src={img}
              className="w-full h-full object-cover"
              alt={`image slider ${i}`}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
