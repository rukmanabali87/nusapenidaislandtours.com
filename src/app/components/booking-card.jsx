'use client'
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { FiCalendar, FiUser, FiChevronDown, FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { productPrices } from "@/app/data/price";
import { toUsd, toAud } from "@/lib/config";
import { trackBeginCheckout, trackPayOnSpotBooking } from "@/lib/gtag";

const ADMIN_WHATSAPP = "6282233083081";

const formatOptionLabel = (type) => {
    if (type === "Without Hotel Transfer") return "Meet at Sanur Harbor (No Transfer)";
    if (type === "With Hotel Transfer") return "Include Bali Hotel Pick-Up & Drop-Off";
    return type;
};

const formatSlugTitle = (slug) =>
    slug
        ? slug
              .split("-")
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(" ")
        : "Private Nusa Penida Tour";

export default function BookingCard({ price = 0, slug }) {
    const [startDate, setStartDate] = useState(new Date());
    const [traveler, setTraveler] = useState(2);

    const router = useRouter();
    
    const currentProductPrices = productPrices[slug];
    
    const [packageType, setPackageType] = useState(
        currentProductPrices ? Object.keys(currentProductPrices)[0] : ""
    );
    let unitPrice = price;

    useEffect(() => {
        if (currentProductPrices) {
            setPackageType(Object.keys(currentProductPrices)[0]);
        }
    }, [slug, currentProductPrices]);

    const effectiveTraveler = (traveler === '' || traveler < 1) ? 2 : traveler;

    if (currentProductPrices && packageType) {
        const typePrices = currentProductPrices[packageType]; 
        const maxPaxInData = Math.max(...Object.keys(typePrices).map(Number));
        const selectedPax = effectiveTraveler > maxPaxInData ? maxPaxInData : effectiveTraveler;
        unitPrice = typePrices[selectedPax] || price;
    }
    
    const paxCount = traveler === '' ? 0 : traveler;
    const totalPrice = unitPrice * paxCount;
    const approxUnitUsd = toUsd(unitPrice);
    const approxUnitAud = toAud(unitPrice);
    const approxTotalUsd = toUsd(totalPrice);

    const isWithoutTransfer = packageType.toLowerCase().includes("without");

    // Alur 1 (Atas): Pay Online Now (Card / QRIS via Xendit Checkout)
    const goToCheckout = () => {
        const finalTraveler = (traveler === '' || traveler < 1) ? 2 : traveler;
        trackBeginCheckout({ slug, packageType, pax: finalTraveler, unitPrice, totalPrice: unitPrice * finalTraveler });
        const url = `/checkout?slug=${slug}&pax=${finalTraveler}&type=${encodeURIComponent(packageType)}&date=${startDate.toISOString()}&method=xendit`;
        router.push(url);
    };

    // Alur 2 (Bawah): Book Now • Pay on the Spot (Langsung ke WhatsApp tanpa form biodata)
    const handleDirectWhatsApp = () => {
        const finalTraveler = (traveler === '' || traveler < 1) ? 2 : traveler;
        const finalTotal = unitPrice * finalTraveler;
        const finalUsd = toUsd(finalTotal);
        const tourTitle = formatSlugTitle(slug);
        const formattedDate = startDate
            ? startDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "short",
                  day: "numeric",
              })
            : "-";

        // Tetap catat sinyal konversi Google Ads (booking-confirmed-whatsapp)
        trackPayOnSpotBooking({
            slug,
            title: tourTitle,
            packageType,
            pax: finalTraveler,
            unitPrice,
            totalPrice: finalTotal,
        });

        const locationLine = isWithoutTransfer
            ? `- Meeting Point: Sanur Harbor Check-In Office (07:45 AM)`
            : `- Bali Hotel & Area: `;

        const message =
            `*NEW BOOKING (PAY ON THE SPOT)*\n\n` +
            `*Tour Package:* ${tourTitle}\n` +
            `*Date:* ${formattedDate}\n` +
            `*Transfer Option:* ${formatOptionLabel(packageType)}\n` +
            `*Travelers:* ${finalTraveler} Person(s) (Private Tour)\n` +
            `*Total Price:* Rp ${finalTotal.toLocaleString("id-ID")} (~USD $${finalUsd})\n\n` +
            `*GUEST DETAILS (Please fill in):*\n` +
            `- Name: \n` +
            `- WhatsApp Number: \n` +
            `${locationLine}\n\n` +
            `_Hi! I would like to book this private tour with Pay on the Spot._`;

        const waUrl = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
    };

    return (
        <>
        <div className="lg:col-span-4 md:col-span-5">
            <div className="sticky top-20 flex flex-col gap-6">

                {/* Booking Card */}
                <div className="p-5 rounded-xl shadow-md dark:shadow-gray-700 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <div className="flex flex-col text-center pb-3 border-b border-slate-100 dark:border-slate-800">
                        <span className="text-xs uppercase tracking-wider font-semibold text-emerald-600 dark:text-emerald-400">
                            Instant Booking • Private Tour
                        </span>
                        <h3 className="text-xl font-bold mt-1">Check Price & Book</h3>
                    </div>
                    
                    <div className="mt-4 space-y-4">
                        <div>
                            <label className="text-sm font-medium block mb-1.5">Tour Date:</label>
                            <div className="form-icon relative w-full h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md border border-gray-200 dark:border-gray-700 flex items-center">
                                <FiCalendar className="w-4 absolute top-3 start-3.5 text-primary z-10 pointer-events-none" />
                                <DatePicker
                                    className="w-full ps-10 py-2 px-3 h-10 outline-none border-0 focus:outline-none focus:ring-0 bg-transparent text-sm"
                                    selected={startDate}
                                    onChange={(date) => date && setStartDate(date)}
                                    minDate={new Date()}
                                    dateFormat="EEE, MMM d, yyyy"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium block mb-1.5">Travelers (Private Group):</label>
                            <div className="form-icon relative">
                                <FiUser className="w-4 h-4 absolute top-3 start-3.5 text-primary" />
                                <input
                                    type="number"
                                    min="1"
                                    max="15"
                                    value={traveler}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setTraveler(val === '' ? '' : Number(val));
                                    }}
                                    className="w-full ps-10 py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:ring-0 text-sm"
                                    placeholder="Number of guests"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium block mb-1.5">Transfer Option:</label>
                            <div className="relative">
                                <select 
                                    className="w-full py-2 pl-3 pr-9 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:ring-0 appearance-none text-sm font-medium" 
                                    value={packageType} 
                                    onChange={(e) => setPackageType(e.target.value)}
                                >
                                    {Object.keys(currentProductPrices || {}).map((type) => (
                                        <option key={type} value={type}>{formatOptionLabel(type)}</option>
                                    ))}
                                </select>
                                
                                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                                    <FiChevronDown className="w-4 h-4" />
                                </div>
                            </div>

                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                                {isWithoutTransfer
                                    ? "✓ Best value: Check in at our Sanur Harbor office at 07:45 AM."
                                    : "✓ Door-to-door private AC car from Canggu, Seminyak, Kuta, Ubud, Sanur & Nusa Dua."}
                            </p>
                        </div>
                    </div>

                    <div className="mt-5">
                        <div className="border-t border-slate-200 dark:border-slate-800 pt-4 mb-4">
                            <div className="flex justify-between items-baseline">
                                <span className="font-semibold text-base">Total ({paxCount} {paxCount === 1 ? 'guest' : 'guests'}):</span>
                                <span className="font-bold text-primary text-xl">
                                    Rp {totalPrice.toLocaleString("id-ID")}
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 mt-1">
                                <span>Approx. ~USD ${approxTotalUsd} total</span>
                                <span>
                                    Rp {unitPrice.toLocaleString("id-ID")} / pax (~USD ${approxUnitUsd} / AUD ${approxUnitAud})
                                </span>
                            </div>
                        </div>

                        {/* Dua Tombol Metode Pembayaran: Online di Atas, Pay on the Spot (Direct WA) di Bawah */}
                        <div className="flex flex-col gap-2.5">
                            <button 
                                onClick={goToCheckout} 
                                disabled={traveler === '' || traveler < 1}
                                className="py-3 px-5 inline-block tracking-wide align-middle duration-300 text-base text-center bg-primary hover:bg-primary/90 text-white rounded-md w-full disabled:opacity-60 disabled:cursor-not-allowed font-semibold shadow-sm cursor-pointer"
                            >
                                Pay Online Now (Card / QRIS)
                            </button>

                            <button 
                                onClick={handleDirectWhatsApp} 
                                disabled={traveler === '' || traveler < 1}
                                className="py-2.5 px-5 tracking-wide align-middle duration-300 text-sm text-center bg-emerald-600 hover:bg-emerald-700 text-white rounded-md w-full disabled:opacity-60 disabled:cursor-not-allowed font-semibold flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                            >
                                <FaWhatsapp className="w-5 h-5" />
                                Book Now • Pay on the Spot
                            </button>

                            <p className="text-[11.5px] text-center text-emerald-700 dark:text-emerald-400 font-medium">
                                No upfront payment • Instant WhatsApp confirmation
                            </p>
                        </div>

                        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                            <div className="flex items-center gap-1.5">
                                <FiCheckCircle className="text-emerald-600 shrink-0 size-3.5" />
                                <span>Full trip travel insurance & island tax (IDR 25K) included</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <FiCheckCircle className="text-emerald-600 shrink-0 size-3.5" />
                                <span>No hidden fees • Private car & fast boat included</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <FiCheckCircle className="text-emerald-600 shrink-0 size-3.5" />
                                <span>Official check-in office right at Sanur Harbor</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
        </>
    );
}
