'use client'
import Link from 'next/link';
import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { productPrices } from "@/app/data/price";
import { POPULAR_COUNTRIES, ALL_COUNTRIES, findCountryByText, formatInternationalPhone } from "@/app/data/countries";
import { trackPayOnSpotBooking } from "@/lib/gtag";
import { HiChevronRight } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";
import { FiMapPin, FiClock, FiCheckCircle, FiChevronDown, FiSearch, FiCheck } from "react-icons/fi";

import Navbar from "@/app/components/navbar";
import Footer from '../components/footer';
import Switcher from '../components/switcher';

const USD_RATE = 16000;

const PICKUP_AREAS = [
    { label: "Seminyak / Legian / Kuta (Pick-up ~06:30 – 07:00 AM)", window: "06:30 - 07:00 AM" },
    { label: "Canggu / Pererenan (Pick-up ~06:15 – 06:45 AM)", window: "06:15 - 06:45 AM" },
    { label: "Sanur / Denpasar (Pick-up ~07:15 – 07:30 AM)", window: "07:15 - 07:30 AM" },
    { label: "Ubud Central (Pick-up ~06:15 – 06:45 AM)", window: "06:15 - 06:45 AM" },
    { label: "Nusa Dua / Jimbaran / Benoa (Pick-up ~06:15 – 06:45 AM)", window: "06:15 - 06:45 AM" },
    { label: "Uluwatu / Other Area (Team will confirm exact time & surcharge if any)", window: "06:00 - 06:30 AM (To Be Confirmed)" },
];

function CheckoutContent() {    
    const searchParams = useSearchParams();
    
    // 1. Tangkap Data dari URL (termasuk method pembayaran: xendit / whatsapp)
    const slug = searchParams.get('slug');
    const pax = Number(searchParams.get('pax')) || 1;
    const type = searchParams.get('type') || '';
    const method = searchParams.get('method') || 'xendit';
    const dateQuery = searchParams.get('date');
    const date = dateQuery ? new Date(dateQuery).toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'short', day: 'numeric'
    }) : '-';

    const isWithoutTransfer = type.toLowerCase().includes('without');

    // 2. Hitung Ulang Harga Demi Keamanan
    let unitPrice = 0;
    const currentProductPrices = productPrices[slug];
    if (currentProductPrices && type) {
        const typePrices = currentProductPrices[type]; 
        if (typePrices) {
            const maxPaxInData = Math.max(...Object.keys(typePrices).map(Number));
            const selectedPax = pax > maxPaxInData ? maxPaxInData : pax;
            unitPrice = typePrices[selectedPax];
        }
    }
    const totalPrice = unitPrice * pax;
    const approxTotalUsd = Math.round(totalPrice / USD_RATE);

    // 3. State untuk Form Pengguna & Pemilih Kode Negara WhatsApp
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [selectedCountry, setSelectedCountry] = useState(POPULAR_COUNTRIES[0]); // Default: Australia (+61)
    const [hasManualCountryPick, setHasManualCountryPick] = useState(false);
    const [phoneLocal, setPhoneLocal] = useState("");
    const [isCountryOpen, setIsCountryOpen] = useState(false);
    const [countryQuery, setCountryQuery] = useState("");
    const [nationality, setNationality] = useState("");
    const [selectedAreaIndex, setSelectedAreaIndex] = useState(0);
    const [pickupPoint, setPickupPoint] = useState("");
    const [note, setNote] = useState("");
    const [formError, setFormError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const countryDropdownRef = useRef(null);
    const countrySearchInputRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target)) {
                setIsCountryOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        if (isCountryOpen && countrySearchInputRef.current) {
            countrySearchInputRef.current.focus();
        }
    }, [isCountryOpen]);

    const handleNationalityChange = (val) => {
        setNationality(val);
        if (!hasManualCountryPick) {
            const matched = findCountryByText(val);
            if (matched) {
                setSelectedCountry(matched);
            }
        }
    };

    const handleSelectCountry = (country) => {
        setSelectedCountry(country);
        setHasManualCountryPick(true);
        setIsCountryOpen(false);
        setCountryQuery("");
        if (!nationality.trim()) {
            setNationality(country.name);
        }
    };

    const fullPhone = formatInternationalPhone(selectedCountry.dial, phoneLocal);
    const localDigitsCount = phoneLocal.replace(/[^0-9]/g, "").length;

    const trimmedQuery = countryQuery.trim().toLowerCase();
    const filteredAllCountries = trimmedQuery
        ? ALL_COUNTRIES.filter(
            (c) =>
                c.name.toLowerCase().includes(trimmedQuery) ||
                c.dial.includes(trimmedQuery) ||
                c.iso.toLowerCase().includes(trimmedQuery)
        )
        : ALL_COUNTRIES;
    
    const formattedTitle = slug 
        ? slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') 
        : 'Tour';

    const chosenArea = PICKUP_AREAS[selectedAreaIndex] || PICKUP_AREAS[0];
    const effectivePickupTime = isWithoutTransfer
        ? "07:45 AM (Meet at Sanur Harbor Office)"
        : chosenArea.window;
    const effectivePickupPoint = isWithoutTransfer
        ? "Sanur Harbor Check-In Office (Jl. Pantai Matahari Terbit)"
        : `${pickupPoint.trim()} (${chosenArea.label.split(' (')[0]})`;

    const validateForm = () => {
        if (!name.trim() || !email.trim() || !phoneLocal.trim() || !nationality.trim()) {
            setFormError("Please fill in your name, email, WhatsApp number, and nationality.");
            return false;
        }
        if (localDigitsCount < 6) {
            setFormError("Please enter a valid WhatsApp phone number.");
            return false;
        }
        if (!isWithoutTransfer && !pickupPoint.trim()) {
            setFormError("Please enter your Bali hotel or villa name so our driver can pick you up.");
            return false;
        }
        setFormError("");
        return true;
    };

    // 4. API Pembayaran Xendit (Online Payment)
    const handleCheckout = async () => {
        if (!validateForm()) return;
        setIsSubmitting(true);

        const orderData = {
            id: `${slug}-${type}`.replace(/[^a-zA-Z0-9]/g, '-').substring(0, 30), 
            productName: `${formattedTitle} (${type})`.substring(0, 48), 
            price: unitPrice, 
            quantity: pax,      
            customerName: name.trim(),
            email: email.trim(),
            phone: fullPhone,
            nationality: nationality.trim(),
            date: date,
            pickupTime: effectivePickupTime,
            pickupPoint: effectivePickupPoint,
            note: note.trim()
        };

        localStorage.setItem('rukmanaPendingOrder', JSON.stringify(orderData));

        try {
            const response = await fetch('/api/xendit/create-invoice', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });
            const data = await response.json();

            if (data.invoiceUrl) {
                window.location.href = data.invoiceUrl; 
            } else {
                setFormError("Failed to create payment link. Please try Pay on the Spot via WhatsApp or try again.");
                setIsSubmitting(false);
            }
        } catch (error) {
            console.error("Checkout error:", error);
            setFormError("A network error occurred. Please check your connection and try again.");
            setIsSubmitting(false);
        }
    };

    // 5. Alur Pay on the Spot (Direct ke WhatsApp Admin)
    const handleWhatsAppCheckout = () => {
        if (!validateForm()) return;

        trackPayOnSpotBooking({
            slug,
            title: formattedTitle,
            packageType: type,
            pax,
            unitPrice,
            totalPrice,
        });

        const message = `*NEW BOOKING (PAY ON THE SPOT)*\n\n` +
            `*Tour Package:* ${formattedTitle}\n` +
            `*Option:* ${isWithoutTransfer ? "Meet at Sanur Harbor (Without Hotel Transfer)" : "With Bali Hotel Pick-Up & Drop-Off"}\n` +
            `*Date:* ${date}\n` +
            `*Schedule / Pick-Up Window:* ${effectivePickupTime}\n` +
            `*Travelers:* ${pax} Person(s) (Private Tour)\n` +
            `*Total Price:* Rp ${totalPrice.toLocaleString("id-ID")} (~USD $${approxTotalUsd})\n\n` +
            `*GUEST DETAILS*\n` +
            `- Name: ${name.trim()}\n` +
            `- Email: ${email.trim()}\n` +
            `- WhatsApp: ${fullPhone}\n` +
            `- Nationality: ${nationality.trim()}\n` +
            `- Meeting / Hotel Location: ${effectivePickupPoint}\n` +
            `- Special Requests: ${note.trim() || '-'}\n\n` +
            `_Hi! I would like to confirm this booking with the Pay on the Spot option._`;

        const adminWhatsApp = "6282233083081"; 
        const waUrl = `https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(message)}`;
        window.open(waUrl, '_blank');
    };

    return (
        <>
            <Navbar navclass="defaultscroll is-sticky" navlight={true} manuclass="!justify-end nav-light" />

            <section className="relative table w-full py-20 lg:py-24 bg-darkblue">
                <div className="container relative">
                    <div className="grid grid-cols-1 text-center mt-10">
                        <h3 className="text-3xl leading-normal font-bold text-white">Complete Your Booking</h3>
                        <p className="text-white/80 text-sm mt-2">
                            {method === 'whatsapp'
                                ? "No upfront payment required — reserve in 1 minute and pay on the day of your tour."
                                : "Instant online reservation with official e-voucher confirmation."}
                        </p>
                    </div>
                </div>
                
                <div className="absolute text-center z-10 bottom-5 start-0 end-0 mx-3">
                    <ul className="tracking-[0.5px] mb-0 inline-block">
                        <li className="inline-block uppercase text-[13px] font-bold duration-500 ease-in-out text-white/70 hover:text-white"><Link href="/">Nusa Penida Island Tours</Link></li>
                        <li className="inline-block text-base text-white/50 mx-0.5"><HiChevronRight className="text-xl inline-block align-middle" /></li>
                        <li className="inline-block uppercase text-[13px] font-bold text-white" aria-current="page">Booking</li>
                    </ul>
                </div>
            </section>
            
            <section className="relative md:py-24 py-16 bg-gray-50 dark:bg-slate-800 min-h-screen">
                <div className="container relative mx-auto px-4">
                    <div className="grid md:grid-cols-12 grid-cols-1 gap-6">
                        
                        {/* BAGIAN KIRI: Form Data Diri */}
                        <div className="lg:col-span-8 md:col-span-7">
                            <div className="p-6 rounded-xl shadow dark:shadow-gray-700 bg-white dark:bg-slate-900 border-t-4 border-primary">
                                <h3 className="text-2xl leading-normal font-semibold mb-2">Guest & Pick-Up Details</h3>
                                <p className="text-slate-400 text-sm mb-6">
                                    We use your WhatsApp & email to send your fast boat boarding pass and driver contact details.
                                </p>

                                {formError && (
                                    <div className="mb-5 p-3.5 rounded-md bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                                        {formError}
                                    </div>
                                )}
                                
                                <div className="grid md:grid-cols-2 grid-cols-1 gap-5">
                                    <div>
                                        <label className="font-semibold text-sm">Full Name <span className="text-red-500">*</span></label>
                                        <input type="text" className="w-full mt-1.5 py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-primary" 
                                            placeholder="e.g. Sarah Jenkins" value={name} onChange={(e) => setName(e.target.value)} required />
                                    </div>
                                    
                                    <div>
                                        <label className="font-semibold text-sm">Nationality <span className="text-red-500">*</span></label>
                                        <input type="text" className="w-full mt-1.5 py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-primary" 
                                            placeholder="e.g. Australia / UK / USA" value={nationality} onChange={(e) => handleNationalityChange(e.target.value)} required />
                                    </div>

                                    {/* WhatsApp Number with Searchable Country Dial Code Picker */}
                                    <div className="relative" ref={countryDropdownRef}>
                                        <label className="font-semibold text-sm">WhatsApp Number <span className="text-red-500">*</span></label>
                                        <div className="mt-1.5 flex items-stretch h-10 rounded-md border border-gray-200 dark:border-gray-700 focus-within:border-primary bg-transparent dark:bg-slate-900">
                                            <button
                                                type="button"
                                                onClick={() => setIsCountryOpen((prev) => !prev)}
                                                aria-label="Select country dial code"
                                                aria-expanded={isCountryOpen}
                                                className="inline-flex items-center gap-1.5 px-2.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border-r border-gray-200 dark:border-gray-700 rounded-s-md text-sm font-medium text-slate-800 dark:text-slate-200 shrink-0 cursor-pointer transition"
                                            >
                                                <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-bold rounded bg-primary/10 text-primary">
                                                    {selectedCountry.iso}
                                                </span>
                                                <span>{selectedCountry.dial}</span>
                                                <FiChevronDown className={`size-3.5 text-slate-400 transition-transform ${isCountryOpen ? "rotate-180" : ""}`} />
                                            </button>

                                            <input
                                                type="tel"
                                                className="w-full py-2 px-3 bg-transparent dark:text-slate-200 rounded-e-md outline-none text-sm"
                                                placeholder="412 345 678"
                                                value={phoneLocal}
                                                onChange={(e) => setPhoneLocal(e.target.value)}
                                                required
                                            />
                                        </div>

                                        {fullPhone && localDigitsCount >= 5 && (
                                            <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-medium">
                                                WhatsApp: {fullPhone} ({selectedCountry.name})
                                            </p>
                                        )}

                                        {isCountryOpen && (
                                            <div className="absolute start-0 top-[72px] z-50 w-72 sm:w-80 rounded-lg bg-white dark:bg-slate-900 shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                                                <div className="p-2 border-b border-gray-100 dark:border-gray-800 bg-slate-50 dark:bg-slate-800/60">
                                                    <div className="relative flex items-center">
                                                        <FiSearch className="size-3.5 text-slate-400 absolute start-2.5 pointer-events-none" />
                                                        <input
                                                            ref={countrySearchInputRef}
                                                            type="text"
                                                            value={countryQuery}
                                                            onChange={(e) => setCountryQuery(e.target.value)}
                                                            onKeyDown={(e) => {
                                                                if (e.key === "Escape") setIsCountryOpen(false);
                                                            }}
                                                            placeholder="Search country or +code..."
                                                            className="w-full ps-8 pe-3 py-1.5 text-xs rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 outline-none focus:border-primary"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="max-h-60 overflow-y-auto divide-y divide-gray-50 dark:divide-gray-800/50 text-sm">
                                                    {!trimmedQuery && (
                                                        <div className="py-1">
                                                            <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                                                Popular Visitor Countries
                                                            </div>
                                                            {POPULAR_COUNTRIES.map((c) => {
                                                                const isSelected = selectedCountry.iso === c.iso;
                                                                return (
                                                                    <button
                                                                        type="button"
                                                                        key={`pop-${c.iso}`}
                                                                        onClick={() => handleSelectCountry(c)}
                                                                        className={`w-full px-3 py-2 flex items-center justify-between text-start hover:bg-primary/5 dark:hover:bg-slate-800 cursor-pointer ${
                                                                            isSelected ? "bg-primary/10 font-semibold text-primary" : "text-slate-700 dark:text-slate-200"
                                                                        }`}
                                                                    >
                                                                        <span className="flex items-center gap-2 truncate">
                                                                            <span className="inline-block w-7 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                                                                {c.iso}
                                                                            </span>
                                                                            <span className="truncate">{c.name}</span>
                                                                        </span>
                                                                        <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500 shrink-0">
                                                                            <span>{c.dial}</span>
                                                                            {isSelected && <FiCheck className="size-3.5 text-primary" />}
                                                                        </span>
                                                                    </button>
                                                                );
                                                            })}
                                                        </div>
                                                    )}

                                                    <div className="py-1">
                                                        <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                                            {trimmedQuery ? "Matching Countries" : "All Countries (A–Z)"}
                                                        </div>
                                                        {filteredAllCountries.length === 0 ? (
                                                            <p className="px-3 py-3 text-xs text-slate-400 text-center">
                                                                No country found for &ldquo;{countryQuery}&rdquo;
                                                            </p>
                                                        ) : (
                                                            filteredAllCountries.map((c) => {
                                                                const isSelected = selectedCountry.iso === c.iso;
                                                                return (
                                                                    <button
                                                                        type="button"
                                                                        key={c.iso}
                                                                        onClick={() => handleSelectCountry(c)}
                                                                        className={`w-full px-3 py-2 flex items-center justify-between text-start hover:bg-primary/5 dark:hover:bg-slate-800 cursor-pointer ${
                                                                            isSelected ? "bg-primary/10 font-semibold text-primary" : "text-slate-700 dark:text-slate-200"
                                                                        }`}
                                                                    >
                                                                        <span className="flex items-center gap-2 truncate">
                                                                            <span className="inline-block w-7 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                                                                {c.iso}
                                                                            </span>
                                                                            <span className="truncate">{c.name}</span>
                                                                        </span>
                                                                        <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500 shrink-0">
                                                                            <span>{c.dial}</span>
                                                                            {isSelected && <FiCheck className="size-3.5 text-primary" />}
                                                                        </span>
                                                                    </button>
                                                                );
                                                            })
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="font-semibold text-sm">Email Address <span className="text-red-500">*</span></label>
                                        <input type="email" className="w-full mt-1.5 py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-primary" 
                                            placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                                    </div>

                                    {isWithoutTransfer ? (
                                        <div className="md:col-span-2 p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                                            <div className="flex items-start gap-3">
                                                <FiMapPin className="size-5 text-emerald-600 shrink-0 mt-0.5" />
                                                <div>
                                                    <h6 className="font-semibold text-emerald-900 dark:text-emerald-200 text-sm">
                                                        Meeting Point: Sanur Harbor Check-In Office (07:45 AM)
                                                    </h6>
                                                    <p className="text-xs text-emerald-800/80 dark:text-emerald-300/80 mt-1 leading-relaxed">
                                                        Address: Jl. Pantai Matahari Terbit, Sanur Kaja, Denpasar. Our staff will send the exact Google Maps pin to your WhatsApp right after booking.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="md:col-span-2">
                                                <label className="font-semibold text-sm">Your Bali Area (Estimated Pick-Up Time) <span className="text-red-500">*</span></label>
                                                <select
                                                    className="w-full mt-1.5 py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-primary text-sm"
                                                    value={selectedAreaIndex}
                                                    onChange={(e) => setSelectedAreaIndex(Number(e.target.value))}
                                                >
                                                    {PICKUP_AREAS.map((area, idx) => (
                                                        <option key={idx} value={idx}>{area.label}</option>
                                                    ))}
                                                </select>
                                                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                                                    <FiClock className="size-3.5 text-primary" />
                                                    <span>Exact morning lobby pick-up time will be reconfirmed via WhatsApp the evening before your trip.</span>
                                                </p>
                                            </div>

                                            <div className="md:col-span-2">
                                                <label className="font-semibold text-sm">Hotel or Villa Name & Address <span className="text-red-500">*</span></label>
                                                <input type="text" className="w-full mt-1.5 py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-primary" 
                                                    placeholder="e.g. The Haven Bali Seminyak (Room 204)" value={pickupPoint} onChange={(e) => setPickupPoint(e.target.value)} required />
                                            </div>
                                        </>
                                    )}

                                    <div className="md:col-span-2">
                                        <label className="font-semibold text-sm">Special Requests / Dietary Notes (Optional)</label>
                                        <textarea 
                                            className="w-full mt-1.5 py-2 px-3 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-primary text-sm" 
                                            placeholder="e.g. Vegetarian lunch, child seat request, or flight schedule..." 
                                            value={note} 
                                            onChange={(e) => setNote(e.target.value)}
                                            rows="3" 
                                        ></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* BAGIAN KANAN: Order Summary */}
                        <div className="lg:col-span-4 md:col-span-5">
                            <div className="p-6 rounded-xl shadow dark:shadow-gray-700 bg-white dark:bg-slate-900 sticky top-28 border border-slate-100 dark:border-slate-800">
                                <h3 className="text-xl text-center leading-normal font-semibold mb-5">Booking Summary</h3>
                                
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between items-start border-b dark:border-gray-800 pb-3">
                                        <span className="text-slate-400 w-1/3">Tour:</span>
                                        <span className="font-semibold text-right w-2/3">{formattedTitle}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Date:</span>
                                        <span className="font-medium">{date}</span>
                                    </div>
                                    <div className="flex justify-between items-start">
                                        <span className="text-slate-400 w-1/3">Transfer:</span>
                                        <span className="font-medium text-right w-2/3">
                                            {isWithoutTransfer ? "Meet at Sanur Harbor" : "With Bali Hotel Pick-Up"}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Schedule:</span>
                                        <span className="font-medium text-right">{effectivePickupTime}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Guests:</span>
                                        <span className="font-medium">{pax} {pax === 1 ? 'Person' : 'People'} (Private)</span>
                                    </div>
                                </div>

                                <div className="border-t dark:border-gray-800 pt-4 mt-5">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <span className="font-semibold text-base">Total Price:</span>
                                        <span className="font-bold text-primary text-xl">Rp {totalPrice.toLocaleString("id-ID")}</span>
                                    </div>
                                    <p className="text-right text-xs text-slate-400 mb-5">
                                        Approx. ~USD ${approxTotalUsd} (Rp {unitPrice.toLocaleString("id-ID")} / person)
                                    </p>

                                    {method === 'whatsapp' ? (
                                        <button 
                                            onClick={handleWhatsAppCheckout} 
                                            className="py-3 px-5 inline-flex items-center justify-center gap-2 tracking-wide align-middle duration-300 text-base text-center bg-emerald-600 hover:bg-emerald-700 text-white rounded-md w-full font-semibold shadow-sm cursor-pointer"
                                        >
                                            <FaWhatsapp className="w-5 h-5" />
                                            Confirm via WhatsApp (Pay on Spot)
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={handleCheckout}
                                            disabled={isSubmitting}
                                            className="py-3 px-5 inline-block tracking-wide align-middle duration-300 text-base text-center bg-primary hover:bg-primary/90 text-white rounded-md w-full font-semibold disabled:opacity-60 cursor-pointer"
                                        >
                                            {isSubmitting ? "Redirecting to Secure Payment..." : "Pay Online Now"}
                                        </button>
                                    )}

                                    <div className="mt-4 space-y-1.5 text-xs text-slate-400">
                                        <p className="flex items-center justify-center gap-1.5">
                                            <FiCheckCircle className="text-emerald-600 shrink-0 size-3.5" />
                                            <span>
                                                {method === 'whatsapp' 
                                                    ? "No upfront charge • Pay on tour day" 
                                                    : "Secure online payment powered by Xendit"}
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
            <Switcher />
        </>
    )
}

export default function CheckoutPage() {
    return (
        <Suspense fallback={<div className="text-center mt-32 text-xl font-bold">Loading booking details...</div>}>
            <CheckoutContent />
        </Suspense>
    );
}
