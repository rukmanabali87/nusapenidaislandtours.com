'use client'
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";

import { placeImage } from "../data/data";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { FiInstagram } from "react-icons/fi";

export default function TourImageSlider() {
    const [isOpen, setIsOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const slides = placeImage.map((image) => ({ src: image }));

    const handleImageClick = (index) => {
        setCurrentImageIndex(index);
        setIsOpen(true);
    };

    return (
        <div className="container-fluid relative overflow-hidden">
            <div className="relative">
                <Swiper
                    modules={[Autoplay]}
                    loop={true}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    spaceBetween={0}
                    breakpoints={{
                        320: { slidesPerView: 2 },
                        480: { slidesPerView: 3 },
                        640: { slidesPerView: 5 },
                        768: { slidesPerView: 6 },
                        1024: { slidesPerView: 8 },
                        1280: { slidesPerView: 10 },
                    }}
                >
                    {placeImage.map((item, index) => (
                        <SwiperSlide key={index}>
                            <button
                                type="button"
                                onClick={() => handleImageClick(index)}
                                className="block w-full h-36 sm:h-40 overflow-hidden cursor-pointer focus:outline-none"
                                aria-label={`View gallery photo ${index + 1}`}
                            >
                                <img
                                    src={item}
                                    className="w-full h-full object-cover hover:scale-105 duration-300"
                                    alt="Nusa Penida Island Gallery"
                                />
                            </button>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <Lightbox
                    open={isOpen}
                    close={() => setIsOpen(false)}
                    slides={slides}
                    index={currentImageIndex}
                />

                <div className="absolute top-1/2 -translate-y-1/2 start-1/2 -translate-x-1/2 z-10 text-center">
                    <a
                        href="https://www.instagram.com/nusapenidaislandtours"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Follow Nusa Penida Island Tours on Instagram"
                        className="size-10 inline-flex items-center justify-center tracking-wide align-middle duration-300 text-base text-center rounded-full border border-primary bg-primary hover:bg-primary/90 text-white shadow-md"
                    >
                        <FiInstagram className="size-5" />
                    </a>
                </div>
            </div>
        </div>
    );
}
