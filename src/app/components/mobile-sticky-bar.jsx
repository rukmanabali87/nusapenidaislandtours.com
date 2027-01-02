'use client'
import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { trackPayOnSpotBooking } from "@/lib/gtag";

const ADMIN_WHATSAPP = "6282233083081";

export default function MobileStickyBar({
    slug,
    title,
    lowestPrice = 0,
    approxLowestUsd = 0,
    twoPaxPrice = 0,
    approxTwoPaxUsd = 0,
}) {
    const handleQuickWhatsApp = () => {
        const defaultPax = 2;
        const estimatedTotal = (twoPaxPrice || lowestPrice) * defaultPax;

        trackPayOnSpotBooking({
            slug,
            title,
            packageType: "Mobile Quick Pay on Spot",
            pax: defaultPax,
            unitPrice: twoPaxPrice || lowestPrice,
            totalPrice: estimatedTotal,
        });

        const message =
            `*NEW BOOKING (PAY ON THE SPOT)*\n\n` +
            `*Tour Package:* ${title}\n` +
            `*Standard Rate (2 Pax):* Rp ${(twoPaxPrice || lowestPrice).toLocaleString("id-ID")}/pax (~USD $${approxTwoPaxUsd || approxLowestUsd})\n\n` +
            `*GUEST DETAILS (Please fill in):*\n` +
            `- Name: \n` +
            `- WhatsApp Number: \n` +
            `- Preferred Tour Date: \n` +
            `- Number of Guests: 2\n` +
            `- Transfer (Meet at Sanur Harbor / Bali Hotel Name): \n\n` +
            `_Hi! I would like to book this private tour with Pay on the Spot (no upfront payment)._`;

        const waUrl = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
    };

    return (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-3.5 py-2.5 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
            <div className="flex items-center justify-between gap-2 max-w-lg mx-auto">
                <div className="min-w-0">
                    <span className="block text-[10.5px] text-emerald-600 dark:text-emerald-400 font-bold truncate">
                        No Upfront Payment • Pay on Spot
                    </span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-[11px] text-slate-500">From</span>
                        <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white whitespace-nowrap">
                            IDR {lowestPrice.toLocaleString("id-ID")}
                        </span>
                        <span className="text-[11px] text-slate-400">(~$${approxLowestUsd})</span>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                    <a
                        href="#sidebar"
                        className="py-2 px-3 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs hover:border-primary"
                    >
                        Price
                    </a>
                    <button
                        type="button"
                        onClick={handleQuickWhatsApp}
                        className="py-2 px-3.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm inline-flex items-center gap-1.5 cursor-pointer"
                    >
                        <FaWhatsapp className="size-4 shrink-0" />
                        <span>Pay on Spot</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
