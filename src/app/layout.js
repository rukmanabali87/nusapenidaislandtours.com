import { DM_Sans, Dancing_Script } from "next/font/google";
import Script from "next/script";
import "./assets/css/tailwind.css";
import WhatsappButton from "./components/WhatsappButton";
import { SITE_URL, GOOGLE_ADS_ID, GOOGLE_TAG_ID } from "@/lib/config";

const dm_sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dancing_script = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing_script",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Nusa Penida Island Tours – Best Private Tour & Snorkeling Packages",
  description:
    "Book private Nusa Penida day tours from Bali with round-trip Sanur fast boat tickets, private AC car, local English-speaking driver, lunch & full travel insurance. Pay on the spot!",
  keywords: [
    "nusa penida island tours",
    "west nusa penida private tour",
    "nusa penida day trip from bali",
    "nusa penida snorkeling manta rays",
  ],
  openGraph: {
    title: "Nusa Penida Island Tours – Private Day Trips & Snorkeling from Bali",
    description:
      "Explore Kelingking Beach, Broken Beach, Diamond Beach & Manta Point with a licensed local operator at Sanur Harbor. All-inclusive & Pay on the Spot!",
    url: SITE_URL,
    siteName: "Nusa Penida Island Tours",
    images: [
      {
        url: `${SITE_URL}/images/tours/west-nusa-penida-tour/1.jpg`,
        width: 1200,
        height: 630,
        alt: "Kelingking Beach West Nusa Penida Private Tour",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nusa Penida Island Tours – Private Day Trips from Bali",
    description:
      "All-inclusive private Nusa Penida tours from Bali with fast boat, lunch & full trip insurance. Pay on the spot!",
    images: [`${SITE_URL}/images/tours/west-nusa-penida-tour/1.jpg`],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light scroll-smooth" dir="ltr">
      <body className={`${dm_sans.variable} ${dancing_script.variable} bg-white dark:bg-slate-900`}>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-ads-config" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ADS_ID}');
            gtag('config', '${GOOGLE_TAG_ID}');
          `}
        </Script>

        {children}

        <WhatsappButton />
      </body>
    </html>
  );
}
