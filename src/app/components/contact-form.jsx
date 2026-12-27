'use client'
import React, { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function ContactForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [comments, setComments] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const text =
            `*WEBSITE INQUIRY*\n\n` +
            `*Name:* ${name.trim()}\n` +
            `*Email:* ${email.trim()}\n` +
            `*Subject:* ${subject.trim()}\n` +
            `*Message:* ${comments.trim() || "-"}`;
        const waUrl = `https://wa.me/6282233083081?text=${encodeURIComponent(text)}`;
        window.open(waUrl, "_blank");
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-12 grid-cols-1 gap-3">
                <div className="lg:col-span-6">
                    <label htmlFor="name" className="font-semibold text-sm">Your Name:</label>
                    <input
                        name="name"
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-2 w-full py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-primary text-sm"
                        placeholder="e.g. Emma Watson"
                        required
                    />
                </div>

                <div className="lg:col-span-6">
                    <label htmlFor="email" className="font-semibold text-sm">Your Email:</label>
                    <input
                        name="email"
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-2 w-full py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-primary text-sm"
                        placeholder="you@example.com"
                        required
                    />
                </div>

                <div className="lg:col-span-12">
                    <label htmlFor="subject" className="font-semibold text-sm">Tour or Question:</label>
                    <input
                        name="subject"
                        id="subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="mt-2 w-full py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-primary text-sm"
                        placeholder="e.g. West Nusa Penida Private Tour for 2 Guests"
                        required
                    />
                </div>

                <div className="lg:col-span-12">
                    <label htmlFor="comments" className="font-semibold text-sm">Your Message:</label>
                    <textarea
                        name="comments"
                        id="comments"
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                        className="mt-2 w-full py-2 px-3 h-28 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-primary text-sm"
                        placeholder="Tell us your preferred tour date, hotel area, or any special requests..."
                    ></textarea>
                </div>
            </div>
            <button
                type="submit"
                className="py-2.5 px-5 inline-flex items-center justify-center gap-2 tracking-wide align-middle duration-300 text-base text-center bg-emerald-600 hover:bg-emerald-700 text-white rounded-md mt-4 w-full font-semibold cursor-pointer"
            >
                <FaWhatsapp className="size-5" />
                <span>Send Inquiry via WhatsApp</span>
            </button>
        </form>
    );
}
