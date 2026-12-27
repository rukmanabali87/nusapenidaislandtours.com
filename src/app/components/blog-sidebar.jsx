import Link from "next/link";
import Image from "next/image";
import { footerSocial } from "../data/data";
import { FiShield, FiMapPin, FiArrowRight } from "react-icons/fi";

export default function BlogSidebar() {
    return (
        <aside className="lg:col-span-4 md:col-span-6">
            <div className="sticky top-24 space-y-6">
                <div className="p-6 rounded-xl shadow dark:shadow-gray-800 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-center">
                    <Image
                        src="/images/logo-nusa-penida-icon.png"
                        width={64}
                        height={64}
                        className="size-16 mx-auto object-contain mb-3"
                        alt="Nusa Penida Island Tours"
                    />
                    <h5 className="text-lg font-semibold">Nusa Penida Local Guides</h5>
                    <p className="text-xs text-primary font-medium mt-0.5">PT. Rejeki Utama Kencana</p>
                    <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                        Written by our Sanur Harbor check-in staff and native Nusa Penida driver-guides to help travelers enjoy a safe, stress-free island trip.
                    </p>

                    <ul className="list-none text-center mt-5 space-x-2">
                        {footerSocial.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <li className="inline" key={index}>
                                    <a
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Social profile"
                                        className="size-9 inline-flex items-center justify-center rounded-md border border-gray-200 dark:border-gray-700 text-slate-500 hover:border-primary hover:text-white hover:bg-primary transition"
                                    >
                                        <Icon className="size-4" />
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <div className="p-6 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300 mb-2">
                        <FiShield className="size-4" />
                        <span>All-In & Pay on the Spot</span>
                    </div>
                    <h5 className="text-lg font-bold text-slate-900 dark:text-white">
                        Ready to Visit Nusa Penida?
                    </h5>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                        Private AC car, Sanur fast boat tickets, lunch, island retribution tax, and full travel insurance included.
                    </p>
                    <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                        <FiMapPin className="size-3.5 text-emerald-600 shrink-0" />
                        <span>Offices at Sanur Harbor & Ped, Nusa Penida</span>
                    </p>
                    <Link
                        href="/tours/west-nusa-penida-tour"
                        className="mt-4 py-2.5 px-4 w-full inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition"
                    >
                        <span>View Best-Seller Tour</span>
                        <FiArrowRight className="size-4" />
                    </Link>
                </div>
            </div>
        </aside>
    );
}
