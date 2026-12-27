import Image from "next/image";
import Link from "next/link";

import Tagline from "./components/tagline";
import Navbar from "./components/navbar";
import HeroVideo from "./components/hero-video";
import Search from "./components/search";
import TopDestinationOne from "./components/top-destination-one";
import About from "./components/about";
import WhyChooseUs from "./components/why-choose-us";

import Footer from "./components/footer";
import Switcher from "./components/switcher";

import { products, getLowestPrice, getLowestPriceUsd } from "./data/product";
import { SITE_URL } from "@/lib/config";

import Blogs from "./components/blogs";
import Client from "./components/client";

import { MdArrowForward, MdStar, MdLocalFireDepartment } from "react-icons/md";
import { FiMapPin, FiShield } from "react-icons/fi";

export const metadata = {
    alternates: {
        canonical: "/",
    },
};

export default function Home() {
    const featuredProducts = [...products]
        .sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)))
        .slice(0, 6);

    const agencyJsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "TravelAgency",
                "@id": `${SITE_URL}/#organization`,
                "name": "Nusa Penida Island Tours",
                "legalName": "PT. Rejeki Utama Kencana",
                "url": SITE_URL,
                "logo": `${SITE_URL}/images/logo-nusa-penida-dark.png`,
                "image": `${SITE_URL}/images/tours/west-nusa-penida-tour/1.jpg`,
                "telephone": "+62-822-3308-3081",
                "email": "hello.nusapenidaislandtours@gmail.com",
                "priceRange": "IDR 485.000 - IDR 1.500.000",
                "address": [
                    {
                        "@type": "PostalAddress",
                        "name": "Sanur Harbor Check-In Office",
                        "streetAddress": "Jalan Pantai Matahari Terbit, Sanur Kaja, Denpasar Selatan",
                        "addressLocality": "Denpasar",
                        "addressRegion": "Bali",
                        "postalCode": "80237",
                        "addressCountry": "ID"
                    },
                    {
                        "@type": "PostalAddress",
                        "name": "Nusa Penida Main Office",
                        "streetAddress": "Jl. Bias Muntig, Ped, Kec. Nusa Penida",
                        "addressLocality": "Klungkung",
                        "addressRegion": "Bali",
                        "postalCode": "80771",
                        "addressCountry": "ID"
                    }
                ],
                "aggregateRating": {
                    "@type": "AggregateRating",
                    "ratingValue": "4.8",
                    "reviewCount": "3700",
                    "bestRating": "5",
                    "worstRating": "1"
                },
                "sameAs": [
                    "https://www.facebook.com/nusapenidaislandtours",
                    "https://www.instagram.com/nusapenidaislandtours",
                    "https://www.tiktok.com/@nusapenidaislandtours"
                ]
            },
            {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                "url": SITE_URL,
                "name": "Nusa Penida Island Tours",
                "publisher": { "@id": `${SITE_URL}/#organization` }
            }
        ]
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(agencyJsonLd) }}
            />
            <Tagline />
            <Navbar navclass="defaultscroll is-sticky tagline-height" navlight={true} manuclass="!justify-end nav-light" />
            <section className="relative w-full h-screen overflow-hidden">
                <HeroVideo />

                <div className="absolute inset-0 bg-slate-900/45"></div>
                <div className="container relative h-full flex items-center">
                    <div className="grid md:grid-cols-12 grid-cols-1 items-center w-full gap-7.5">
                        <div className="lg:col-span-8 md:col-span-8">
                            <div className="inline-flex items-center gap-2 mb-4 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-white text-xs sm:text-sm font-medium backdrop-blur-xs">
                                <FiShield className="size-4 text-emerald-400 shrink-0" />
                                <span>Official Sanur Harbor Operator • All-In & Fully Insured</span>
                            </div>

                            <p className="text-3xl font-dancing! text-white mb-3">
                                Discover the Beauty of Nusa Penida
                            </p>

                            <h1 className="font-bold text-white lg:leading-normal leading-tight text-4xl lg:text-6xl mb-5">
                                Leave the Road, <br /> Sail to the Island
                            </h1>

                            <p className="text-white/85 text-lg sm:text-xl max-w-xl mb-7">
                                Private day trips from Bali with fast boat tickets, local driver-guide, lunch & full trip insurance — book now and pay on the spot.
                            </p>

                            <div className="flex flex-wrap items-center gap-3">
                                <a
                                    href="#tour-packages"
                                    className="py-3 px-6 inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold rounded-md shadow-md transition duration-300"
                                >
                                    <span>View Best-Selling Tours</span>
                                    <MdArrowForward size={18} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container relative -mt-16 z-1">
                <Search />
            </div>

            <section className="relative md:py-24 py-16 overflow-hidden">
                <TopDestinationOne />

                <div id="tour-packages" className="container relative md:mt-24 mt-16 scroll-mt-24">
                    <div className="grid grid-cols-1 pb-8 text-center">
                        <h2 className="mb-4 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">
                            Our Private Tour Packages
                        </h2>

                        <p className="text-slate-400 max-w-xl mx-auto">
                            Curated private itineraries with transparent IDR & USD pricing, full travel insurance, and flexible Pay on the Spot booking.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 mt-6 gap-6">
                        {featuredProducts.map((item) => {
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
                                            <div className="flex items-center justify-between gap-2 mb-2">
                                                <p className="flex items-center text-slate-400 text-sm font-medium">
                                                    <FiMapPin className="text-primary size-4 me-1 shrink-0" />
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

                                        <Link
                                            href={`/tours/${item.slug}`}
                                            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline shrink-0"
                                        >
                                            <span>View Deal</span>
                                            <MdArrowForward size={16} />
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-8 text-center">
                        <Link
                            href="/packages"
                            className="inline-flex items-center gap-1.5 py-2.5 px-5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary hover:text-primary font-medium text-sm transition"
                        >
                            <span>See All Tour Packages</span>
                            <MdArrowForward size={18} />
                        </Link>
                    </div>
                </div>

                <About />

                <WhyChooseUs />

                <Client />
                <Blogs />
            </section>
            <Footer />
            <Switcher />
        </>
    );
}
