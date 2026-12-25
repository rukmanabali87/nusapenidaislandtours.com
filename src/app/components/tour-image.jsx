'use client'
import React, { useState } from "react";
import Image from "next/image";
import { FiCamera } from 'react-icons/fi';

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function TourImage({ images = [] }) {
    const [photoIndex, setActiveIndex] = useState(0);
    const [isOpen, setOpen] = useState(false);

    if (!Array.isArray(images) || images.length < 4) {
        return null;
    }

    const slides = images.map((image) => ({ src: image.src, alt: image.alt }));

    const handleOpen = (index) => {
        setActiveIndex(index);
        setOpen(true);
    };

    const gridSpans = [
        { span: "md:col-span-8 col-span-7", sizes: "(max-width: 768px) 60vw, 50vw", priority: true },
        { span: "md:col-span-4 col-span-5", sizes: "(max-width: 768px) 42vw, 28vw", priority: true },
        { span: "md:col-span-4 col-span-5", sizes: "(max-width: 768px) 42vw, 28vw", priority: false },
        { span: "md:col-span-8 col-span-7", sizes: "(max-width: 768px) 60vw, 50vw", priority: false },
    ];

    return (
        <>
            <div className="grid grid-cols-12 gap-3 md:gap-4">
                {gridSpans.map((slot, idx) => {
                    const img = images[idx];
                    return (
                        <div className={slot.span} key={idx}>
                            <button
                                type="button"
                                onClick={() => handleOpen(idx)}
                                aria-label={`View photo: ${img.alt || 'Tour highlight'}`}
                                className="group relative block w-full overflow-hidden rounded-lg shadow dark:shadow-gray-800 cursor-pointer focus:outline-none"
                            >
                                <div className="relative w-full lg:h-64 md:h-48 h-44">
                                    <Image
                                        src={img.src}
                                        alt={img.alt || "Nusa Penida Tour"}
                                        fill
                                        priority={slot.priority}
                                        className="object-cover object-center scale-100 group-hover:scale-105 duration-500"
                                        sizes={slot.sizes}
                                    />
                                </div>
                                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/35 duration-300"></div>

                                {/* Caption pill on hover / bottom-left */}
                                {img.alt && (
                                    <span className="absolute bottom-2.5 start-2.5 px-2.5 py-1 rounded bg-slate-900/65 text-white text-xs font-medium backdrop-blur-xs">
                                        {img.alt}
                                    </span>
                                )}

                                {/* Tap-to-expand gallery indicator on bottom-right tile */}
                                {idx === 3 && (
                                    <span className="absolute bottom-2.5 end-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/90 text-slate-900 text-xs font-semibold shadow">
                                        <FiCamera className="size-3.5 text-primary" />
                                        <span>View {images.length} Photos</span>
                                    </span>
                                )}
                            </button>
                        </div>
                    );
                })}
            </div>

            <Lightbox
                open={isOpen}
                close={() => setOpen(false)}
                slides={slides}
                index={photoIndex}
            />
        </>
    );
}
