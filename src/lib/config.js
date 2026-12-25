export const SITE_URL = "https://www.nusapenidaislandtours.com";

// Official Google Ads & Google Tag IDs for Nusa Penida Island Tours
export const GOOGLE_ADS_ID = "AW-18453106195";
export const GOOGLE_TAG_ID = "GT-NCNV3WLQ";

// Optional manual conversion labels (the part after "AW-18453106195/..." in Google Ads -> Goals -> Conversions)
// Leave empty if using Google Ads URL rules (/success & /booking-confirmed-whatsapp) or automatic gtag events.
export const GOOGLE_ADS_CONVERSION_LABELS = {
    purchaseOnline: process.env.NEXT_PUBLIC_GADS_LABEL_PURCHASE || "",
    bookingPayOnSpot: process.env.NEXT_PUBLIC_GADS_LABEL_PAY_ON_SPOT || "",
    whatsappClick: process.env.NEXT_PUBLIC_GADS_LABEL_WHATSAPP || "",
};
