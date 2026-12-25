import React from "react";
import { FiMapPin, FiMail, FiFacebook, FiInstagram, FiPhone } from "react-icons/fi";

export default function Tagline() {
    return (
        <div className="tagline bg-[#157F84]">
            <div className="container relative">
                <div className="grid grid-cols-1">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                        <ul className="list-none hidden md:flex items-center space-x-4 text-slate-200">
                            <li className="inline-flex items-center">
                                <FiMapPin className="size-3.5 me-1.5 text-amber-300" />
                                <span>Sanur Harbor & Nusa Penida Official Offices</span>
                            </li>
                        </ul>

                        <ul className="list-none flex items-center ms-auto">
                            <li className="inline-flex items-center">
                                <FiMail className="text-slate-200 size-3.5" />
                                <a
                                    href="mailto:hello.nusapenidaislandtours@gmail.com"
                                    className="ms-1.5 text-slate-200 hover:text-white"
                                >
                                    hello.nusapenidaislandtours@gmail.com
                                </a>
                            </li>
                            <li className="inline-flex items-center ms-4">
                                <ul className="list-none flex items-center space-x-3">
                                    <li className="inline-flex mb-0">
                                        <a
                                            href="https://www.facebook.com/nusapenidaislandtours"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Facebook"
                                            className="text-slate-200 hover:text-white"
                                        >
                                            <FiFacebook className="size-4 align-middle" />
                                        </a>
                                    </li>
                                    <li className="inline-flex mb-0">
                                        <a
                                            href="https://www.instagram.com/nusapenidaislandtours"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Instagram"
                                            className="text-slate-200 hover:text-white"
                                        >
                                            <FiInstagram className="size-4 align-middle" />
                                        </a>
                                    </li>
                                    <li className="inline-flex mb-0">
                                        <a
                                            href="https://wa.me/6282233083081"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="WhatsApp"
                                            className="text-slate-200 hover:text-white"
                                        >
                                            <FiPhone className="size-4 align-middle" />
                                        </a>
                                    </li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
