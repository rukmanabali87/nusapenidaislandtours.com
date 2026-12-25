import { products } from "@/app/data/product";
import { productPrices } from "@/app/data/price";
import TourDetailPage from "@/app/components/tour-detail-page";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/config";

const USD_RATE = 16000;

const getPriceBounds = (slug) => {
    const data = productPrices[slug];
    if (!data) return { low: 600000, high: 1350000 };
    const all = Object.values(data).flatMap((group) => Object.values(group));
    return {
        low: Math.min(...all),
        high: Math.max(...all),
    };
};

export function generateStaticParams() {
    return products.map((tour) => ({
        slug: tour.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const tour = products.find((item) => item.slug === slug);

    if (!tour) {
        return {
            title: "Tour Not Found",
            description: "The requested tour does not exist.",
        };
    }

    const { low } = getPriceBounds(tour.slug);
    const approxUsd = Math.round(low / USD_RATE);
    const adAlignedDesc = `Book ${tour.productData.title} from IDR ${low.toLocaleString("id-ID")} (~$${approxUsd}). Private AC car, round-trip Sanur fast boat, lunch, island tax & full travel insurance included. Pay on the spot!`;

    return {
        title: `${tour.productData.title} (Private All-In) | Nusa Penida Island Tours`,
        description: adAlignedDesc,

        alternates: {
            canonical: `${SITE_URL}/tours/${tour.slug}`,
        },

        openGraph: {
            title: `${tour.productData.title} – Private All-Inclusive Day Trip`,
            description: adAlignedDesc,
            url: `${SITE_URL}/tours/${tour.slug}`,
            siteName: "Nusa Penida Island Tours",
            images: [
                {
                    url: `${SITE_URL}${tour.images[0].src}`,
                    width: 1200,
                    height: 630,
                    alt: tour.images[0].alt,
                },
            ],
            locale: "en_US",
            type: "website",
        },

        twitter: {
            card: "summary_large_image",
            title: `${tour.productData.title} – Private All-Inclusive Day Trip`,
            description: adAlignedDesc,
            images: [`${SITE_URL}${tour.images[0].src}`],
        },
    };
}

export default async function TourDetail({ params }) {
    const { slug } = await params;

    const tour = products.find((item) => item.slug === slug);

    if (!tour) return notFound();

    const { low, high } = getPriceBounds(tour.slug);
    const pageUrl = `${SITE_URL}/tours/${tour.slug}`;

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": ["Product", "TouristTrip"],
                "name": tour.productData.title,
                "description": tour.productData.desc1,
                "url": pageUrl,
                "image": tour.images.map((img) => `${SITE_URL}${img.src}`),
                "touristType": ["Couples", "Families", "International Travelers"],
                "provider": {
                    "@type": "TravelAgency",
                    "name": "Nusa Penida Island Tours (PT. Rejeki Utama Kencana)",
                    "url": SITE_URL,
                    "telephone": "+62-822-3308-3081",
                    "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "Jalan Pantai Matahari Terbit, Sanur Kaja",
                        "addressLocality": "Denpasar",
                        "addressRegion": "Bali",
                        "postalCode": "80237",
                        "addressCountry": "ID"
                    }
                },
                "offers": {
                    "@type": "AggregateOffer",
                    "url": pageUrl,
                    "priceCurrency": "IDR",
                    "lowPrice": low,
                    "highPrice": high,
                    "availability": "https://schema.org/InStock"
                },
                "aggregateRating": {
                    "@type": "AggregateRating",
                    "ratingValue": "4.8",
                    "reviewCount": "3700",
                    "bestRating": "5",
                    "worstRating": "1"
                }
            },
            ...(Array.isArray(tour.faqData) && tour.faqData.length > 0
                ? [
                    {
                        "@type": "FAQPage",
                        "mainEntity": tour.faqData.map((faq) => ({
                            "@type": "Question",
                            "name": faq.title,
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": faq.desc
                            }
                        }))
                    }
                ]
                : [])
        ]
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <TourDetailPage data={tour} />
        </>
    );
}
