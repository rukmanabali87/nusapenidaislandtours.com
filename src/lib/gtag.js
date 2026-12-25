import { GOOGLE_ADS_ID, GOOGLE_ADS_CONVERSION_LABELS } from "./config";

const sendGtag = (...args) => {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag(...args);
    }
};

export const trackBeginCheckout = ({ slug, packageType, pax, unitPrice, totalPrice }) => {
    sendGtag("event", "begin_checkout", {
        currency: "IDR",
        value: Number(totalPrice) || 0,
        items: [
            {
                item_id: slug || "tour",
                item_name: slug || "Nusa Penida Tour",
                item_variant: packageType || "Standard",
                price: Number(unitPrice) || 0,
                quantity: Number(pax) || 1,
            },
        ],
    });
};

export const trackPayOnSpotBooking = ({ slug, title, packageType, pax, unitPrice, totalPrice }) => {
    const value = Number(totalPrice) || 0;

    // 1. Standard lead/booking event detected by Google Tag (GT-NCNV3WLQ / AW-18453106195)
    sendGtag("event", "generate_lead", {
        currency: "IDR",
        value,
        method: "whatsapp_pay_on_spot",
        tour_slug: slug || "",
        tour_name: title || "",
        transfer_option: packageType || "",
        pax: Number(pax) || 1,
    });

    // 2. Virtual URL & page_view so 1-click URL-based Conversion Rules in Google Ads UI
    // ("URL contains booking-confirmed-whatsapp") work immediately without extra code edits!
    if (typeof window !== "undefined" && window.history?.replaceState) {
        const url = new URL(window.location.href);
        url.searchParams.set("status", "booking-confirmed-whatsapp");
        window.history.replaceState({}, "", url.toString());
    }
    sendGtag("event", "page_view", {
        page_title: `Booking Confirmed (Pay on Spot) - ${title || "Nusa Penida Tour"}`,
        page_path: `/booking-confirmed-whatsapp?tour=${encodeURIComponent(slug || "tour")}`,
    });

    // 3. Optional manual conversion label support
    if (GOOGLE_ADS_CONVERSION_LABELS.bookingPayOnSpot) {
        sendGtag("event", "conversion", {
            send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_CONVERSION_LABELS.bookingPayOnSpot}`,
            value,
            currency: "IDR",
        });
    }
};

export const trackOnlinePurchase = ({ orderId, id, productName, price, quantity }) => {
    if (typeof window === "undefined") return;

    const dedupeKey = `gads_tracked_order_${orderId || "latest"}`;
    if (orderId && orderId !== "-" && sessionStorage.getItem(dedupeKey)) {
        return;
    }

    const totalValue = (Number(price) || 0) * (Number(quantity) || 1);

    sendGtag("event", "purchase", {
        transaction_id: orderId && orderId !== "-" ? orderId : `order_${Date.now()}`,
        currency: "IDR",
        value: totalValue,
        items: [
            {
                item_id: id || "tour",
                item_name: productName || "Nusa Penida Tour",
                price: Number(price) || 0,
                quantity: Number(quantity) || 1,
            },
        ],
    });

    if (GOOGLE_ADS_CONVERSION_LABELS.purchaseOnline) {
        sendGtag("event", "conversion", {
            send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_CONVERSION_LABELS.purchaseOnline}`,
            value: totalValue,
            currency: "IDR",
            transaction_id: orderId && orderId !== "-" ? orderId : undefined,
        });
    }

    if (orderId && orderId !== "-") {
        sessionStorage.setItem(dedupeKey, "1");
    }
};

export const trackWhatsAppClick = ({ pathname, tourTitle }) => {
    sendGtag("event", "contact", {
        method: "floating_whatsapp",
        page_path: pathname || "",
        tour_name: tourTitle || "General Inquiry",
    });

    if (GOOGLE_ADS_CONVERSION_LABELS.whatsappClick) {
        sendGtag("event", "conversion", {
            send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_CONVERSION_LABELS.whatsappClick}`,
        });
    }
};
