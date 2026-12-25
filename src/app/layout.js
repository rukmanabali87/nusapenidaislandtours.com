import { DM_Sans, Dancing_Script } from "next/font/google";
import Script from "next/script";
import "./assets/css/tailwind.css";
import "./assets/css/materialdesignicons.min.css";
import WhatsappButton from "./components/WhatsappButton";
import { SITE_URL, GOOGLE_ADS_ID, GOOGLE_TAG_ID } from "@/lib/config";  

const dm_sans = DM_Sans({
  subsets: ["latin"],
  variable: '--font-dm-sans',
});

const dancing_script = Dancing_Script({
  subsets: ["latin"],
  variable: '--font-dancing_script',
});

export const metadata = {
  title: "Nusa Penida Island Tours – Best Private Tour & Snorkeling Packages",
  description: "Book the best Nusa Penida Island tours with private driver, snorkeling at Manta Point, fast boat tickets, and customizable Bali tour packages.",
  keywords: [
        "nusa penida island tours",
        "nusa penida tour",
        "private nusa penida tour",
        "nusa penida day trip",
  ],
    alternates: {
        canonical: SITE_URL,
    },
  openGraph: {
        title: "West Nusa Penida Tour – Private Day Trip",
        description:
            "Explore the western side of Nusa Penida including Kelingking Beach, Broken Beach, Angels Billabong, and Crystal Bay with a private driver.",
        url: SITE_URL,
        siteName: "Nusa Penida Island Tours",
        images: [
            {
                url: `${SITE_URL}/images/west-penida.jpg`,
                width: 1200,
                height: 630
            }
        ],
        type: "article"
    }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light scroll-smooth" dir="ltr">
      
      <body className={`${dm_sans.variable} ${dancing_script.variable}  bg-white dark:bg-slate-900`}>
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