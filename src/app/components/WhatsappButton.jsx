'use client'
import React from "react";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { products } from "@/app/data/product";
import { trackWhatsAppClick } from "@/lib/gtag";

const WhatsappButton = () => {
  const pathname = usePathname() || "";
  const phoneNumber = "6282233083081";

  const isTourDetail = pathname.startsWith("/tours/");
  const currentSlug = isTourDetail ? pathname.replace("/tours/", "").split("/")[0] : "";
  const matchedTour = currentSlug ? products.find((item) => item.slug === currentSlug) : null;

  const message = matchedTour
    ? `Hi! I'm currently in Bali and interested in booking the ${matchedTour.productData.title}. Could you confirm availability?`
    : "Hi! I'm in Bali and have a question about your Nusa Penida private tours.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      onClick={() => trackWhatsAppClick({ pathname, tourTitle: matchedTour?.productData?.title })}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={`fixed start-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg transition-all duration-300 px-3.5 py-3 ${
        isTourDetail ? "bottom-20 md:bottom-5" : "bottom-5"
      }`}
    >
      <FaWhatsapp className="size-6 shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold pr-1">
        Ask via WhatsApp
      </span>
    </a>
  );
};

export default WhatsappButton;
