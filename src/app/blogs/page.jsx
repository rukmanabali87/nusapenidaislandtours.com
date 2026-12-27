import Link from "next/link";
import Image from "next/image";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import Switcher from "../components/switcher";

import { blogData } from "../data/data";
import { FiClock, FiChevronRight } from "react-icons/fi";
import { HiChevronRight } from "react-icons/hi";

export const metadata = {
    title: "Nusa Penida Travel Guides & Tips | Nusa Penida Island Tours",
    description:
        "Read practical Nusa Penida travel tips from our local Bali team: best cliff viewpoints, Sanur fast boat boarding advice, and manta ray snorkeling guides.",
    alternates: {
        canonical: "/blogs",
    },
};

export default function BlogsPage() {
    return (
        <>
            <Navbar navclass="defaultscroll is-sticky" navlight={true} manuclass="!justify-end nav-light" />
            <section className="relative table w-full items-center py-36 bg-[url('/images/bg/cta.jpg')] bg-center bg-no-repeat bg-cover">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/80 to-slate-900"></div>
                <div className="container relative">
                    <div className="grid grid-cols-1 pb-8 text-center mt-10">
                        <h1 className="text-4xl leading-normal tracking-wider font-semibold text-white">
                            Nusa Penida Travel Guides
                        </h1>
                    </div>
                </div>

                <div className="absolute text-center z-10 bottom-5 start-0 end-0 mx-3">
                    <ul className="tracking-[0.5px] mb-0 inline-block">
                        <li className="inline-block uppercase text-[13px] font-bold duration-500 ease-in-out text-white/60 hover:text-white">
                            <Link href="/">Nusa Penida Island Tours</Link>
                        </li>
                        <li className="inline-block text-base text-white/50 mx-0.5">
                            <HiChevronRight className="text-xl inline-block align-middle" />
                        </li>
                        <li className="inline-block uppercase text-[13px] font-bold text-white" aria-current="page">
                            Travel Guides
                        </li>
                    </ul>
                </div>
            </section>

            <section className="relative md:py-24 py-16">
                <div className="container relative">
                    <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
                        {blogData.map((item) => (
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

                                        <h2 className="text-lg font-semibold">
                                            <Link href={`/blog-detail/${item.id}`} className="hover:text-primary duration-300 ease-in-out">
                                                {item.title}
                                            </Link>
                                        </h2>
                                        <p className="text-slate-400 text-sm mt-2 leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>

                                <div className="mt-4">
                                    <Link href={`/blog-detail/${item.id}`} className="text-primary font-semibold text-sm hover:underline inline-flex items-center">
                                        Read Travel Guide <FiChevronRight className="size-4 ms-1" />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
            <Switcher />
        </>
    );
}
