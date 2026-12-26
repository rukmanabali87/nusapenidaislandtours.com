'use client'
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/swiper-bundle.css";

import { products, getLowestPrice, getLowestPriceUsd } from "@/app/data/product";
import { MdArrowForward, MdStar, MdLocalFireDepartment } from "react-icons/md";
import { FiMapPin } from "react-icons/fi";

export default function RelatedTours({ currentSlug }) {
    const otherTours = products
        .filter((item) => item.slug !== currentSlug)
        .sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)));

    if (otherTours.length === 0) return null;

    return (
        <div className="container relative md:mt-24 mt-16 pt-12 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6">
                <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                        More Island Adventures
                    </span>
                    <h3 className="mt-1 md:text-3xl text-2xl leading-normal font-semibold">
                        Other Private Tours You Might Like
                    </h3>
                    <p className="text-slate-400 text-sm sm:text-base mt-1 max-w-xl">
                        Want to add snorkeling with Manta Rays, explore East Nusa Penida’s Diamond Beach, or hop over to Nusa Lembongan?
                    </p>
                </div>

                <Link
                    href="/packages"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
                >
                    <span>View All {products.length} Packages</span>
                    <MdArrowForward size={17} />
                </Link>
            </div>

            <div className="mt-2">
                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation={true}
                    pagination={{ clickable: true }}
                    spaceBetween={20}
                    breakpoints={{
                        320: { slidesPerView: 1.12 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="!pb-12 !px-1 !pt-2"
                >
                    {otherTours.map((item) => {
                        const lowestIdr = getLowestPrice(item.slug);
                        const lowestUsd = getLowestPriceUsd(item.slug);

                        return (
                            <SwiperSlide key={item.id} className="h-auto">
                                <div
                                    className={`group h-full rounded-xl bg-white dark:bg-slate-900 transition duration-300 flex flex-col justify-between ${
                                        item.isBestSeller
                                            ? "shadow-md ring-2 ring-amber-400/80 dark:ring-amber-500/70"
                                            : "shadow dark:shadow-gray-700 border border-slate-100 dark:border-slate-800"
                                    }`}
                                >
                                    <div>
                                        <div className="relative overflow-hidden rounded-t-lg shadow-xs mx-3 mt-3">
                                            <Link href={`/tours/${item.slug}`} className="block overflow-hidden">
                                                {item.images?.[0]?.src && (
                                                    <div className="relative w-full h-52">
                                                        <Image
                                                            src={item.images[0].src}
                                                            alt={item.images[0].alt || item.productData.title}
                                                            fill
                                                            sizes="(max-width: 768px) 85vw, 33vw"
                                                            className="object-cover object-center scale-100 group-hover:scale-105 duration-500"
                                                        />
                                                    </div>
                                                )}
                                            </Link>

                                            {item.isBestSeller && (
                                                <div className="absolute top-3 start-3 z-10 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-bold uppercase tracking-wide shadow-md">
                                                    <MdLocalFireDepartment className="size-4 shrink-0" />
                                                    <span>{item.badge || "Best Seller"}</span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="p-4 pb-2">
                                            <div className="flex items-center justify-between gap-2 mb-2">
                                                <p className="flex items-center text-slate-400 text-xs sm:text-sm font-medium">
                                                    <FiMapPin className="text-primary size-3.5 me-1 shrink-0" />
                                                    {item.productData.place}
                                                </p>

                                                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">
                                                    Private Tour
                                                </span>
                                            </div>

                                            <Link
                                                href={`/tours/${item.slug}`}
                                                className="text-lg font-semibold hover:text-primary duration-300 ease-in-out block"
                                            >
                                                {item.productData.title}
                                            </Link>

                                            <div className="flex items-center mt-2">
                                                <span className="text-slate-400 text-xs">TripAdvisor:</span>
                                                <ul className="flex items-center text-amber-400 list-none ms-1.5">
                                                    {[...Array(5)].map((_, i) => (
                                                        <li key={i} className="inline-flex items-center">
                                                            <MdStar className="text-base" />
                                                        </li>
                                                    ))}
                                                    <li className="text-slate-700 dark:text-slate-200 text-xs font-semibold ms-1">
                                                        4.8
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-4 pt-3 mt-2 flex justify-between items-end border-t border-slate-100 dark:border-gray-800">
                                        <div>
                                            <span className="block text-xs text-slate-400 font-medium">
                                                From (per person)
                                            </span>
                                            <div className="flex flex-wrap items-baseline gap-1.5 mt-0.5">
                                                <span className="text-base sm:text-lg font-bold text-primary">
                                                    IDR {lowestIdr.toLocaleString("id-ID")}
                                                </span>
                                                <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                                                    ~USD ${lowestUsd}
                                                </span>
                                            </div>
                                        </div>

                                        <Link
                                            href={`/tours/${item.slug}`}
                                            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline shrink-0"
                                        >
                                            <span>View Deal</span>
                                            <MdArrowForward size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div>
        </div>
    );
}
