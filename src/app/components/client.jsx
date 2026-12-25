'use client'
import React from "react";
import dynamic from "next/dynamic";
import { FiCheckCircle, FiExternalLink } from "react-icons/fi";

import { ClientData, TRIPADVISOR_REVIEW_URL } from "../data/data";

const TinySlider = dynamic(() => import('tiny-slider-react'), { ssr: false })
import 'tiny-slider/dist/tiny-slider.css';

export default function Client() {
    const settings = {
        container: '.tiny-three-item',
        controls: false,
        mouseDrag: true,
        loop: true,
        rewind: true,
        autoplay: true,
        autoplayButtonOutput: false,
        autoplayTimeout: 4500,
        navPosition: "bottom",
        speed: 400,
        gutter: 16,
        responsive: {
            992: {
                items: 3
            },
            767: {
                items: 2
            },
            320: {
                items: 1
            },
        },
    };

    return (
        <div className="container relative md:mt-24 mt-16">
            <div className="grid grid-cols-1 pb-6 text-center">
                <div className="inline-flex items-center justify-center gap-2 mx-auto mb-3 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-sm font-medium">
                    <FiCheckCircle className="size-4 shrink-0" />
                    <span>4.8 ★ Rated Across 3,700+ Verified TripAdvisor Reviews</span>
                </div>

                <h3 className="mb-3 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">
                    What Our Guests Say
                </h3>

                <p className="text-slate-400 max-w-xl mx-auto">
                    Real 5-star reviews from international travelers who explored Nusa Penida with our local island drivers and guides.
                </p>
            </div>

            <div className="grid grid-cols-1 mt-4">
                <div className="tiny-three-item">
                    <TinySlider settings={settings}>
                        {ClientData.map((item, index) => {
                            const initials = item.initials || item.name.slice(0, 2).toUpperCase();
                            return (
                                <div className="tiny-slide text-center" key={index}>
                                    <div className="cursor-grab">
                                        <div className="content relative rounded-lg shadow dark:shadow-gray-700 m-2 p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 before:content-[''] before:absolute before:start-1/2 before:-bottom-[4px] before:box-border before:border-8 before:rotate-[45deg] before:border-t-transparent before:border-e-white dark:before:border-e-slate-900 before:border-b-white dark:before:border-b-slate-900 before:border-s-transparent before:shadow-testi dark:before:shadow-gray-700 before:origin-top-left">
                                            <ul className="list-none mb-3 text-amber-400">
                                                <li className="inline"><i className="mdi mdi-star text-lg"></i></li>
                                                <li className="inline"><i className="mdi mdi-star text-lg"></i></li>
                                                <li className="inline"><i className="mdi mdi-star text-lg"></i></li>
                                                <li className="inline"><i className="mdi mdi-star text-lg"></i></li>
                                                <li className="inline"><i className="mdi mdi-star text-lg"></i></li>
                                            </ul>
                                            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>

                                        <div className="text-center mt-5">
                                            <div className="size-12 rounded-full bg-emerald-600 text-white font-semibold text-sm flex items-center justify-center shadow-md mx-auto">
                                                {initials}
                                            </div>
                                            <h6 className="mt-2 font-semibold text-slate-900 dark:text-white">{item.name}</h6>
                                            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
                                                <FiCheckCircle className="size-3" />
                                                {item.possition}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </TinySlider>
                </div>
            </div>

            <div className="mt-8 text-center">
                <a
                    href={TRIPADVISOR_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-2.5 px-5 rounded-md border border-emerald-600 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white transition duration-300 text-sm font-semibold"
                >
                    <span>Read All Verified Reviews on TripAdvisor</span>
                    <FiExternalLink className="size-4" />
                </a>
            </div>
        </div>
    )
}
