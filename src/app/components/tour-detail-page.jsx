import React from "react";
import Link from "next/link";
import Image from "next/image";

import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import Switcher from "@/app/components/switcher";
import { FiMapPin, FiClock, FiUsers, FiGlobe, FiDollarSign, FiActivity, FiShield } from "react-icons/fi";
import { HiChevronRight } from "react-icons/hi";

import TourImage from "@/app/components/tour-image";
import TourDetailFaq from "@/app/components/faq/tour-detail-faq";
import TourHighlights from "@/app/components/tour-highlights";
import TourItinerary from "@/app/components/tour-itinerary";
import TourInclusions from "@/app/components/tour-inclusions";
import Client from "@/app/components/client";
import RelatedTours from "@/app/components/related-tours";
import BookingCard from "@/app/components/booking-card";
import { productPrices } from "@/app/data/price";

const USD_RATE = 16000;

export default function TourDetailPage({ data }) {

    const iconMap = {
        clock: FiClock,
        users: FiUsers,
        globe: FiGlobe,
        dollar: FiDollarSign,
        activity: FiActivity,
    };
    
    const {
        slug,
        productData,
        images,
        tourDetailAbout,
        highlightsData,
        itineraryData,
        inclusionsData,
        faqData
    } = data;

    const priceGroups = productPrices[slug] ? Object.values(productPrices[slug])[0] : null;
    const twoPaxPrice = priceGroups ? (priceGroups[2] || Object.values(priceGroups)[0]) : 0;
    const lowestPrice = priceGroups ? Math.min(...Object.values(priceGroups)) : 0;
    const approxLowestUsd = lowestPrice ? Math.round(lowestPrice / USD_RATE) : 0;
    const approxTwoPaxUsd = twoPaxPrice ? Math.round(twoPaxPrice / USD_RATE) : 0;

    return (
        <div className="pb-20 md:pb-0">
        <Navbar navclass="defaultscroll is-sticky" navlight={true} manuclass="!justify-end nav-light" />

        <section className="relative table w-full items-center py-32 md:py-36 bg-center bg-no-repeat bg-cover">
            <div className="absolute inset-0 -z-20">
            <Image
                src={images[0].src}
                alt={images[0].alt}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
            />
            </div>

            <div className="absolute inset-0 bg-linear-to-b from-slate-900/45 via-slate-900/65 to-slate-900/90"></div>

            <div className="container relative">
                <div className="grid grid-cols-1 pb-6 text-center mt-10">
                    <div className="flex flex-wrap items-center justify-center gap-2 mx-auto mb-3">
                        {data.isBestSeller && (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-bold uppercase tracking-wide shadow">
                                ★ {data.badge || "Best Seller"}
                            </span>
                        )}
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-semibold backdrop-blur-xs">
                            <FiShield className="size-3.5" />
                            <span>100% Private Tour • Full Insurance & Island Tax Included</span>
                        </span>
                    </div>
                    <h1 className="text-3xl md:text-4xl leading-normal tracking-wide font-bold text-white">
                        {productData.title}
                    </h1>
                </div>
            </div>

            <div className="absolute text-center z-10 bottom-5 start-0 end-0 mx-3">
                <ul className="tracking-[0.5px] mb-0 inline-block">
                    <li className="inline-block uppercase text-[13px] font-bold text-white/60 hover:text-white">
                        <Link href="/packages">Tours</Link>
                    </li>
                    <li className="inline-block text-base text-white/50 mx-0.5">
                        <HiChevronRight className="text-xl inline-block align-middle" />
                    </li>
                    <li className="inline-block uppercase text-[13px] font-bold text-white">
                        {productData.title}
                    </li>
                </ul>
            </div>
        </section>

        <section className="relative md:py-24 py-12">
            <div className="container relative">
                <div className="grid md:grid-cols-12 grid-cols-1 gap-6">
                    <div className="lg:col-span-8 md:col-span-7">

                    <TourImage images={images} />

                    <h2 className="text-2xl font-semibold mt-6">{productData.title}</h2>

                    <p className="flex items-center text-slate-400 font-medium mt-2">
                        <FiMapPin className="size-4 me-1 text-primary" />
                        {productData.place}
                    </p>

                    <ul className="list-none">
                        {tourDetailAbout?.map((item, index) => {
                            const Icon = iconMap[item.icon];

                            return (
                                <li key={index} className="inline-flex items-center me-5 mt-5">
                                    {Icon && <Icon className="size-6 stroke-[1.5] text-primary" />}
                                    <div className="ms-3">
                                        <p className="font-medium text-sm">{item.name}</p>
                                        <span className="text-slate-500 dark:text-slate-400 font-medium text-sm">
                                            {item.title}
                                        </span>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Quick Jump Banner for Mobile above fold */}
                    <div className="mt-6 md:hidden p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-3">
                        <div>
                            <p className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                                2 Guests: IDR {twoPaxPrice.toLocaleString("id-ID")}/pax (~USD ${approxTwoPaxUsd})
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                Book online in 1 min • Pay on the Spot available
                            </p>
                        </div>
                        <a
                            href="#sidebar"
                            className="py-2 px-4 shrink-0 text-center font-semibold text-xs bg-emerald-600 hover:bg-emerald-700 text-white rounded-md shadow-xs"
                        >
                            Check Price
                        </a>
                    </div>

                    <div className="mt-6">
                        <h5 className="text-lg font-semibold">Tour Descriptions:</h5>
                        <p className="text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">{productData.desc1}</p>
                        <p className="text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">{productData.desc2}</p>
                        <p className="text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">{productData.desc3}</p>
                    </div>

                    <div className="mt-8">
                        <h5 className="text-lg font-semibold mb-5">Tour Highlights:</h5>
                        <TourHighlights items={highlightsData} />
                    </div>

                    <div className="mt-8">
                        <h5 className="text-lg font-semibold">Tour Itinerary:</h5>
                        <TourItinerary items={itineraryData} />
                    </div>

                    <TourInclusions items={inclusionsData} />

                    <div className="mt-8">
                        <h5 className="text-lg font-semibold">Questions & Answers:</h5>
                        <TourDetailFaq items={faqData} />
                    </div>
                    </div >
                    <div id="sidebar" className="lg:col-span-4 md:col-span-5 scroll-mt-24">
                        <BookingCard slug={slug} />
                    </div>
                </div>
            </div>

            <Client />
            <RelatedTours currentSlug={slug} />
        </section>

        {/* Sticky Bottom Booking Bar for Mobile Visitors */}
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-4 py-2.5 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
            <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
                <div>
                    <span className="block text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                        All-In & Insured • Pay on Spot
                    </span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-xs text-slate-500">From</span>
                        <span className="text-base font-bold text-slate-900 dark:text-white">
                            IDR {lowestPrice.toLocaleString("id-ID")}
                        </span>
                        <span className="text-xs text-slate-400">(~$${approxLowestUsd})</span>
                    </div>
                </div>
                <a
                    href="#sidebar"
                    className="py-2.5 px-5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm shrink-0"
                >
                    Book / Check Price
                </a>
            </div>
        </div>

        <Footer />
        <Switcher />
        </div>
    );
}
