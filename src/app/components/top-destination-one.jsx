'use client'
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";

import { topDestination } from "../data/data";

export default function TopDestinationOne() {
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
                    modules={[Navigation, Autoplay]}
                    loop={true}
                    navigation={true}
                    autoplay={{ delay: 4000, disableOnInteraction: false }}
                    spaceBetween={16}
                    breakpoints={{
                        320: { slidesPerView: 1.2 },
                        540: { slidesPerView: 2 },
                        768: { slidesPerView: 3 },
                        1024: { slidesPerView: 4 },
                        1280: { slidesPerView: 5 },
                    }}
                >
                    {topDestination.map((item, index) => (
                        <SwiperSlide key={index}>
                            <Link
                                href={item.link || "/packages"}
                                className="group relative block overflow-hidden rounded-xl shadow dark:shadow-gray-800"
                            >
                                <div className="relative w-full h-72">
                                    <Image
                                        src={item.image}
                                        alt={item.place}
                                        fill
                                        sizes="(max-width: 768px) 80vw, 22vw"
                                        className="object-cover object-center scale-100 group-hover:scale-105 duration-500"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-linear-to-b from-transparent via-slate-900/20 to-slate-900/85"></div>
                                <div className="absolute p-4 bottom-0 start-0">
                                    <span className="text-lg font-semibold text-white group-hover:text-primary duration-300">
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
