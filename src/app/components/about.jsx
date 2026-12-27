'use client'
import React from "react";
import Link from "next/link";
import Image from "next/image";

import { FiUsers, FiAward, FiChevronRight } from 'react-icons/fi';

export default function About(){
    return(
        <div className="container relative md:mt-24 mt-16">
            <div className="grid md:grid-cols-12 grid-cols-1 items-center gap-6 relative">
                <div className="md:col-span-5">
                    <div className="relative">
                        <Image
                            src='/images/kelingking-viewpoint.jpg'
                            width={600}
                            height={750}
                            sizes="(max-width: 768px) 90vw, 40vw"
                            className="mx-auto rounded-3xl shadow dark:shadow-gray-700 w-[90%] h-auto"
                            alt="Kelingking Beach Viewpoint Nusa Penida"
                        />

                        <div className="absolute flex items-center bottom-16 md:-start-10 -start-5 p-4 rounded-lg shadow-md dark:shadow-gray-800 bg-white dark:bg-slate-900 w-56 m-3">
                            <div className="flex items-center justify-center h-[65px] min-w-[65px] bg-primary/5 text-primary text-center rounded-xl me-3">
                                <FiUsers className="size-6"></FiUsers>
                            </div>
                            <div className="flex-1">
                                <span className="text-slate-400 text-sm">Happy Guests</span>
                                <p className="text-xl font-bold">4,500+</p>
                            </div>
                        </div>

                        <div className="absolute flex items-center top-16 md:-end-10 -end-5 p-4 rounded-lg shadow-md dark:shadow-gray-800 bg-white dark:bg-slate-900 w-60 m-3">
                            <div className="flex items-center justify-center h-[65px] min-w-[65px] bg-emerald-500/10 text-emerald-600 text-center rounded-xl me-3">
                                <FiAward className="size-6"></FiAward>
                            </div>
                            <div className="flex-1">
                                <span className="text-slate-400 text-sm">TripAdvisor</span>
                                <p className="text-xl font-bold">4.8 ★ Rated</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-7">
                    <div className="lg:ms-8">
                        <h3 className="mb-6 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">Nusa Penida Island Tours</h3>

                        <p className="text-slate-400 max-w-xl mb-6">
                            Discover the best of Nusa Penida with a licensed local operator (PT. Rejeki Utama Kencana) with offices right at Sanur Harbor and on Nusa Penida Island. Enjoy private air-conditioned transport, experienced local driver-guides who know the best photo spots, transparent pricing, and flexible Pay on the Spot options.
                        </p>

                        <Link href="/packages" className="py-2.5 px-5 inline-flex items-center gap-1.5 tracking-wide align-middle duration-300 text-base text-center bg-primary hover:bg-primary/90 text-white rounded-md font-medium">
                            <span>Explore Tour Packages</span>
                            <FiChevronRight className="size-4" />
                        </Link>
                    </div>
                </div>

                <div className="absolute bottom-0 start-1/3 -z-1">
                    <img src='/images/map-plane-big.png' width="600" height="300" loading="lazy" className="lg:w-[600px] w-96 h-auto" alt="Flight route decorative illustration"/>
                </div>
            </div>
        </div>
    )
}
