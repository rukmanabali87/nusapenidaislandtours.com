import { SITE_URL } from "@/lib/config";

export default function robots() {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: [
                    "/checkout",
                    "/success",
                    "/user-invoice",
                    "/comingsoon",
                    "/404",
                    "/api/",
                ],
            },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    };
}
