import Link from 'next/link';
import Image from 'next/image';

import Navbar from "../components/navbar";
import Blogs from '../components/blogs';
import Client from '../components/client';
import About from '../components/about';
import Footer from '../components/footer';
import Switcher from '../components/switcher';

import { HiChevronRight } from "react-icons/hi";
import { FiMapPin, FiShield, FiUsers, FiAnchor } from "react-icons/fi";
import TourImageSlider from '../components/tour-image-slider';

const operationsHighlights = [
    {
        icon: FiAnchor,
        title: "Sanur Harbor Check-In Office",
        subtitle: "Jl. Pantai Matahari Terbit, Sanur",
        desc: "Direct harbor assistance right at the Sanur fast boat boarding point for smooth check-in and ticket handling."
    },
    {
        icon: FiMapPin,
        title: "Nusa Penida Island Office",
        subtitle: "Jl. Bias Muntig, Ped, Nusa Penida",
        desc: "On-island dispatch center managing our private air-conditioned vehicles and daily island tour operations."
    },
    {
        icon: FiUsers,
        title: "Local Driver-Guides",
        subtitle: "English-Speaking Island Natives",
        desc: "Experienced Nusa Penida drivers who navigate island roads safely and help capture your best vacation photos."
    },
    {
        icon: FiShield,
        title: "Licensed Bali Tour Operator",
        subtitle: "PT. Rejeki Utama Kencana",
        desc: "Registered Indonesian tour company trusted by thousands of international travelers with 4.8 ★ TripAdvisor reviews."
    }
];

export const metadata = {
    title: "About Us – Official Sanur Harbor & Nusa Penida Operator | Nusa Penida Island Tours",
    description:
        "Learn about Nusa Penida Island Tours (PT. Rejeki Utama Kencana). Licensed Bali tour operator with check-in offices at Sanur Harbor & Ped, Nusa Penida and 4.8★ TripAdvisor reviews.",
    alternates: {
        canonical: "/aboutus",
    },
};

export default function Aboutus(){
    return(
        <>
        <Navbar navclass="defaultscroll is-sticky" navlight={true} manuclass="!justify-end nav-light"/>
        <section className="relative w-full py-36 overflow-hidden">
            <Image
                src="/images/bg/wide-view-kelingking-beach.jpg"
                alt="About Nusa Penida Island Tours"
                fill
                priority
                className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/80 to-slate-900"></div>

            <div className="container relative">
                <div className="grid grid-cols-1 pb-8 text-center mt-10">
                    <h1 className="text-4xl leading-normal tracking-wider font-semibold text-white">
                        About Us
                    </h1>
                </div>
            </div>

            <div className="absolute text-center z-10 bottom-5 start-0 end-0 mx-3">
                <ul className="tracking-[0.5px] mb-0 inline-block">
                    <li className="inline-block uppercase text-[13px] font-bold duration-500 ease-in-out text-white/50 hover:text-white"><Link href="/">Nusa Penida Island Tours</Link></li>
                    <li className="inline-block text-base text-white/50 mx-0.5 ltr:rotate-0 rtl:rotate-180"><HiChevronRight className="text-xl inline-block align-middle" /></li>
                    <li className="inline-block uppercase text-[13px] font-bold duration-500 ease-in-out text-white" aria-current="page">About Us</li>
                </ul>
            </div>
        </section>

        <section className="relative md:pb-24 pb-16">
            <About/>

            <div className="container relative md:mt-24 mt-16">
                <div className="grid grid-cols-1 pb-6 text-center">
                    <h3 className="mb-4 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">Our Offices & Local Team</h3>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Operated by PT. Rejeki Utama Kencana, we coordinate every step of your journey directly from both sides of the crossing — mainland Bali and Nusa Penida Island.
                    </p>
                </div>

                <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 mt-8 gap-6">
                    {operationsHighlights.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div className="p-6 rounded-xl shadow dark:shadow-gray-700 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800" key={index}>
                                <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                                    <Icon className="size-6" />
                                </div>
                                <h5 className="text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h5>
                                <p className="text-xs font-medium text-primary mt-1">{item.subtitle}</p>
                                <p className="text-slate-400 text-sm mt-3 leading-relaxed">{item.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </div>

            <Client/>

            <Blogs/>
        </section>
        <TourImageSlider/>
        <Footer/>
        <Switcher/>
        </>
    )
}
