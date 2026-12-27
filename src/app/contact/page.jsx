import Link from "next/link";
import Image from "next/image";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import Switcher from "../components/switcher";
import MapModalTwo from "../components/map-modal-two";
import ContactForm from "../components/contact-form";

import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

export const metadata = {
    title: "Contact Us – Sanur Harbor & Nusa Penida Offices | Nusa Penida Island Tours",
    description:
        "Contact Nusa Penida Island Tours (PT. Rejeki Utama Kencana) via 24/7 WhatsApp (+62 822-3308-3081), email, or visit our Sanur Harbor & Ped Nusa Penida check-in offices.",
    alternates: {
        canonical: "/contact",
    },
};

export default function Contact() {
    return (
        <>
            <Navbar navclass="defaultscroll is-sticky" navlight={false} manuclass="!justify-end" />
            <div className="container-fluid relative mt-20">
                <div className="grid grid-cols-1">
                    <div className="w-full leading-[0] border-0">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4252.309786677275!2d115.4880491109013!3d-8.675245191336657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd27263e49ab575%3A0x7cd8e064eb1ff6e6!2sJl.%20Bias%20Muntig!5e1!3m2!1sid!2sid!4v1792982329383!5m2!1sid!2sid"
                            style={{ border: "0" }}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Nusa Penida Island Tours Main Office Map"
                            className="w-full h-[420px]"
                        ></iframe>
                    </div>
                </div>
            </div>

            <section className="relative lg:py-24 py-16">
                <div className="container">
                    <div className="grid md:grid-cols-12 grid-cols-1 items-center gap-6">
                        <div className="lg:col-span-7 md:col-span-6">
                            <Image
                                src="/images/travel-train-station.svg"
                                width={500}
                                height={400}
                                className="w-full max-w-[500px] h-auto mx-auto"
                                alt="Contact Nusa Penida Island Tours Team"
                            />
                        </div>

                        <div className="lg:col-span-5 md:col-span-6">
                            <div className="lg:ms-5">
                                <div className="bg-white dark:bg-slate-900 rounded-xl shadow dark:shadow-gray-800 p-6 border border-slate-100 dark:border-slate-800">
                                    <h1 className="mb-2 text-2xl leading-normal font-bold">
                                        Contact Our Local Team
                                    </h1>
                                    <p className="text-slate-400 text-sm mb-6">
                                        Fast replies 7 days a week for last-minute bookings, custom groups, and hotel pick-up inquiries.
                                    </p>

                                    <ContactForm />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container lg:mt-24 mt-16">
                    <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6">
                        <div className="text-center px-6">
                            <div className="size-20 bg-primary/5 text-primary rounded-xl text-2xl flex align-middle justify-center items-center mx-auto shadow-sm dark:shadow-gray-800">
                                <FiPhone />
                            </div>
                            <div className="content mt-7">
                                <h2 className="text-lg font-semibold">24/7 WhatsApp & Phone</h2>
                                <p className="text-slate-400 mt-3 text-sm">
                                    Direct support before, during, and after your island trip — message us anytime for instant availability.
                                </p>
                                <div className="mt-5">
                                    <Link href="https://wa.me/6282233083081" target="_blank" className="text-primary font-semibold">
                                        +62 822-3308-3081
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="text-center px-6">
                            <div className="size-20 bg-primary/5 text-primary rounded-xl text-2xl flex align-middle justify-center items-center mx-auto shadow-sm dark:shadow-gray-800">
                                <FiMail />
                            </div>
                            <div className="content mt-7">
                                <h2 className="text-lg font-semibold">Official Email</h2>
                                <p className="text-slate-400 mt-3 text-sm">
                                    For group quotations, partner inquiries, or booking voucher assistance, reach our reservation desk by email.
                                </p>
                                <div className="mt-5">
                                    <Link href="mailto:hello.nusapenidaislandtours@gmail.com" className="text-primary font-semibold">
                                        hello.nusapenidaislandtours@gmail.com
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="text-center px-6">
                            <div className="size-20 bg-primary/5 text-primary rounded-xl text-2xl flex align-middle justify-center items-center mx-auto shadow-sm dark:shadow-gray-800">
                                <FiMapPin />
                            </div>
                            <div className="content mt-7">
                                <h2 className="text-lg font-semibold">Our 2 Harbor & Island Offices</h2>
                                <p className="text-slate-400 mt-3 text-sm">
                                    <strong>Sanur Harbor:</strong> Jl. Pantai Matahari Terbit, Sanur, Denpasar 80237
                                    <br />
                                    <strong>Nusa Penida:</strong> Jl. Bias Muntig, Ped, Kec. Nusa Penida, Kabupaten Klungkung, Bali 80771
                                </p>
                                <MapModalTwo />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
            <Switcher />
        </>
    );
}
