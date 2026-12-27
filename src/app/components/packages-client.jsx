'use client';

import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/navbar";
import Search from "../components/search";
import { products, getLowestPrice, getLowestPriceUsd } from "../data/product";
import { useSearchParams, useRouter } from "next/navigation";

import { FiMapPin, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { MdStar, MdArrowForward, MdLocalFireDepartment } from "react-icons/md";
import { HiChevronRight } from "react-icons/hi";
import Switcher from "../components/switcher";
import Footer from "../components/footer";

export default function PackagesClient() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const q = (searchParams.get("q") || "").trim().toLowerCase();
    const city = (searchParams.get("city") || "").trim().toLowerCase();

    const filteredTours = [...products]
        .sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)))
        .filter((item) => {
            const matchesCity = !city || item.productData.place.toLowerCase().includes(city);
            const matchesQuery =
                !q ||
                item.productData.title.toLowerCase().includes(q) ||
                item.productData.desc1.toLowerCase().includes(q) ||
                item.productData.place.toLowerCase().includes(q);
            return matchesCity && matchesQuery;
        });

    const itemsPerPage = 6;
    const currentPage = Number(searchParams.get("page")) || 1;
    const totalPages = Math.max(1, Math.ceil(filteredTours.length / itemsPerPage));

    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentPackages = filteredTours.slice(startIndex, startIndex + itemsPerPage);

    const goToPage = (page) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", String(page));
        router.push(`/packages?${params.toString()}`);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <>
            <Navbar navclass="defaultscroll is-sticky" navlight={true} manuclass="!justify-end nav-light" />
            <section className="relative w-full py-36 overflow-hidden">
                <Image
                    src="/images/tours/west-east-tour-combination/1-new.jpg"
                    alt="Nusa Penida Private Tour Packages"
                    fill
                    priority
                    className="object-cover object-center"
                />

                <div className="absolute inset-0 bg-linear-to-b from-slate-900/60 via-slate-900/80 to-slate-900"></div>
                <div className="container relative">
                    <div className="grid grid-cols-1 pb-8 text-center mt-10">
                        <h1 className="text-4xl leading-normal tracking-wider font-semibold text-white">All Private Tour Packages</h1>
                    </div>
                </div>
                
                <div className="absolute text-center z-10 bottom-5 start-0 end-0 mx-3">
                    <ul className="tracking-[0.5px] mb-0 inline-block">
                        <li className="inline-block uppercase text-[13px] font-bold duration-500 ease-in-out text-white/50 hover:text-white"><Link href="/">Nusa Penida Island Tours</Link></li>
                        <li className="inline-block text-base text-white/50 mx-0.5 ltr:rotate-0 rtl:rotate-180"><HiChevronRight className="text-xl inline-block align-middle" /></li>
                        <li className="inline-block uppercase text-[13px] font-bold duration-500 ease-in-out text-white" aria-current="page">Tour Packages</li>
                    </ul>
                </div>
            </section>

            <section className="relative py-4 bg-gray-50 dark:bg-slate-800">
                <div className="container relative">
                    <Search />
                </div>
            </section>

            <section className="relative md:py-24 py-16">
                <div className="container relative">
                    {currentPackages.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-slate-500 text-lg">No matching tour packages found.</p>
                            <Link href="/packages" className="mt-4 inline-block py-2 px-5 bg-primary text-white rounded-md text-sm font-medium">
                                View All Packages
                            </Link>
                        </div>
                    ) : (
                        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
                            {currentPackages.map((item) => {
                                const lowestIdr = getLowestPrice(item.slug);
                                const lowestUsd = getLowestPriceUsd(item.slug);

                                return (
                                    <div
                                        className={`group rounded-xl bg-white dark:bg-slate-900 transition duration-300 flex flex-col justify-between ${
                                            item.isBestSeller
                                                ? "shadow-md ring-2 ring-amber-400/80 dark:ring-amber-500/70"
                                                : "shadow dark:shadow-gray-700 border border-slate-100 dark:border-slate-800"
                                        }`}
                                        key={item.id}
                                    >
                                        <div>
                                            <div className="relative overflow-hidden rounded-t-lg shadow-xs mx-3 mt-3">
                                                <Link href={`/tours/${item.slug}`} className="block overflow-hidden">
                                                    {item.images?.[0]?.src && (
                                                        <div className="relative w-full h-56">
                                                            <Image
                                                                src={item.images[0].src}
                                                                alt={item.images[0].alt || item.productData.title}
                                                                fill
                                                                sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 31vw"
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
                                                <p className="flex items-center text-slate-400 text-sm font-medium mb-2">
                                                    <FiMapPin className="text-primary size-4 me-1" />
                                                    {item.productData.place}
                                                </p>

                                                <Link href={`/tours/${item.slug}`} className="text-lg font-semibold hover:text-primary duration-300 ease-in-out block">
                                                    {item.productData.title}
                                                </Link>

                                                <div className="flex items-center mt-2">
                                                    <span className="text-slate-400 text-sm">TripAdvisor:</span>
                                                    <ul className="flex items-center text-amber-400 list-none ms-2">
                                                        {[...Array(5)].map((_, i) => (
                                                            <li key={i} className="inline-flex items-center">
                                                                <MdStar className="text-lg" />
                                                            </li>
                                                        ))}
                                                        <li className="text-slate-700 dark:text-slate-200 text-xs font-semibold ms-1">
                                                            4.8 (Verified)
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
                                                    <span className="text-lg font-bold text-primary">
                                                        IDR {lowestIdr.toLocaleString("id-ID")}
                                                    </span>
                                                    <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                                                        ~USD ${lowestUsd}
                                                    </span>
                                                </div>
                                            </div>

                                            <Link href={`/tours/${item.slug}`} className="inline-flex items-center gap-1 text-primary hover:underline font-semibold text-sm shrink-0">
                                                <span>View Deal</span>
                                                <MdArrowForward size={16} />
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {totalPages > 1 && (
                    <div className="grid md:grid-cols-12 grid-cols-1 mt-6">
                        <div className="md:col-span-12 text-center">
                            <nav aria-label="Page navigation">
                                <ul className="inline-flex items-center -space-x-px">
                                    <li>
                                        <button
                                            onClick={() => goToPage(Math.max(currentPage - 1, 1))}
                                            disabled={currentPage === 1}
                                            className="size-10 inline-flex justify-center items-center text-slate-400 bg-white dark:bg-slate-900 rounded-s-3xl border border-gray-100 dark:border-gray-800 hover:bg-primary hover:text-white disabled:opacity-40"
                                        >
                                            <FiChevronLeft className="size-5" />
                                        </button>
                                    </li>

                                    {Array.from({ length: totalPages }).map((_, index) => {
                                        const page = index + 1;
                                        return (
                                            <li key={page}>
                                                <button
                                                    onClick={() => goToPage(page)}
                                                    className={`size-10 inline-flex justify-center items-center border ${
                                                        currentPage === page
                                                            ? "bg-primary text-white border-primary"
                                                            : "bg-white dark:bg-slate-900 text-slate-400 border-gray-100 dark:border-gray-800 hover:bg-primary hover:text-white"
                                                    }`}
                                                >
                                                    {page}
                                                </button>
                                            </li>
                                        );
                                    })}

                                    <li>
                                        <button
                                            onClick={() => goToPage(Math.min(currentPage + 1, totalPages))}
                                            disabled={currentPage === totalPages}
                                            className="size-10 inline-flex justify-center items-center text-slate-400 bg-white dark:bg-slate-900 rounded-e-3xl border border-gray-100 dark:border-gray-800 hover:bg-primary hover:text-white disabled:opacity-40"
                                        >
                                            <FiChevronRight className="size-5" />
                                        </button>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                    </div>
                )}
            </section>
            <Footer />
            <Switcher />
        </>
    );
}
