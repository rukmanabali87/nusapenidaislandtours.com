import React from "react";
import Link from "next/link";
import Image from "next/image";

import { blogData } from "../data/data";
import { FiClock, FiChevronRight } from "react-icons/fi";

export default function Blogs() {
    return (
        <div className="container relative md:mt-24 mt-16">
            <div className="grid grid-cols-1 pb-6 text-center">
                <h2 className="mb-4 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">
                    Nusa Penida Travel Guides & Tips
                </h2>
                <p className="text-slate-400 max-w-xl mx-auto">
                    Practical advice from our local Sanur Harbor and Nusa Penida team to help you plan a smooth, unforgettable island day trip.
                </p>
            </div>

            <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 mt-6 gap-6">
                {blogData.slice(0, 3).map((item) => (
                    <article className="group relative overflow-hidden flex flex-col justify-between" key={item.id}>
                        <div>
                            <Link href={`/blog-detail/${item.id}`} className="relative block w-full h-56 overflow-hidden rounded-lg shadow dark:shadow-gray-800">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 31vw"
                                    className="object-cover object-center group-hover:scale-105 duration-500"
                                />
                                <div className="absolute top-3 start-3">
                                    <span className="bg-primary text-white text-xs px-2.5 py-1 font-semibold rounded-md shadow">
                                        {item.tag}
                                    </span>
                                </div>
                            </Link>

                            <div className="mt-5">
                                <div className="flex items-center text-slate-400 text-xs mb-2 gap-3">
                                    <span>{item.date}</span>
                                    {item.readTime && (
                                        <span className="inline-flex items-center gap-1">
                                            <FiClock className="size-3.5 text-primary" />
                                            {item.readTime}
                                        </span>
                                    )}
                                </div>

                                <Link
                                    href={`/blog-detail/${item.id}`}
                                    className="text-lg font-semibold hover:text-primary duration-300 ease-in-out block"
                                >
                                    {item.title}
                                </Link>
                                <p className="text-slate-400 text-sm mt-2 leading-relaxed">{item.desc}</p>
                            </div>
                        </div>

                        <div className="mt-4">
                            <Link
                                href={`/blog-detail/${item.id}`}
                                className="text-primary font-semibold text-sm hover:underline inline-flex items-center"
                            >
                                Read Travel Guide <FiChevronRight className="size-4 ms-1" />
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
