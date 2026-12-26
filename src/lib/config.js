export const SITE_URL = "https://www.nusapenidaislandtours.com";

// ============================================================================
// PENGATURAN KURS MATA UANG (Ubah angka di bawah ini kapan saja)
// Seluruh tampilan harga ~USD dan ~AUD di Home, Packages, Detail Tur,
// Kalkulator Booking, Checkout, dan Meta Google akan otomatis ikut berubah.
// ============================================================================
export const USD_RATE = 16000; // 1 USD dalam Rupiah (IDR)
export const AUD_RATE = 10300; // 1 AUD dalam Rupiah (IDR)

export const toUsd = (idrAmount) => {
    const val = Number(idrAmount) || 0;
    return val > 0 ? Math.round(val / USD_RATE) : 0;
};

export const toAud = (idrAmount) => {
    const val = Number(idrAmount) || 0;
    return val > 0 ? Math.round(val / AUD_RATE) : 0;
};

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
