'use client'
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";

import { topDestination } from "../data/data";

export default function TopDestinationTwo() {
    return (
        <div className="container relative">
            <div className="grid grid-cols-1 pb-8 text-center">
                <h3 className="mb-4 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">
                    Top Destinations
                </h3>
                <p className="text-slate-400 max-w-xl mx-auto">
                    Explore Nusa Penida’s most iconic cliff viewpoints, natural lagoons, and crystal-clear snorkeling bays.
                </p>
            </div>

            <div className="relative mt-4">
                <Swiper
                    modules={[Autoplay]}
                    loop={true}
                    autoplay={{ delay: 3500, disableOnInteraction: false }}
                    spaceBetween={16}
                    breakpoints={{
                        320: { slidesPerView: 2 },
                        768: { slidesPerView: 3 },
                        992: { slidesPerView: 4 },
                        1200: { slidesPerView: 6 },
                    }}
                >
                    {topDestination.map((item, index) => (
                        <SwiperSlide key={index}>
                            <Link href={item.link || "/packages"} className="group block text-center p-2">
                                <div className="relative overflow-hidden rounded-full mx-auto size-32 md:size-36 shadow dark:shadow-gray-800">
                                    <Image
                                        src={item.image}
                                        alt={item.place}
                                        fill
                                        sizes="(max-width: 768px) 40vw, 16vw"
                                        className="object-cover scale-100 group-hover:scale-105 duration-500"
                                    />
                                </div>
                                <div className="mt-3">
                                    <span className="text-base font-medium group-hover:text-primary duration-300">
                                        {item.place}
                                    </span>
                                </div>
                            </Link>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
}
