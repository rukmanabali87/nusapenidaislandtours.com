import { SITE_URL } from "@/lib/config";
import { products } from "@/app/data/product";
import { blogData } from "@/app/data/data";

export default function sitemap() {
    const now = new Date();

    const staticRoutes = [
        {
            url: SITE_URL,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 1.0,
        },
        {
            url: `${SITE_URL}/packages`,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${SITE_URL}/aboutus`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${SITE_URL}/blogs`,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 0.7,
        },
        {
            url: `${SITE_URL}/contact`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${SITE_URL}/terms`,
            lastModified: now,
            changeFrequency: "yearly",
            priority: 0.4,
        },
    ];

    const tourRoutes = products.map((tour) => ({
        url: `${SITE_URL}/tours/${tour.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: tour.isBestSeller ? 0.95 : 0.85,
    }));

    const blogRoutes = blogData.map((post) => ({
        url: `${SITE_URL}/blog-detail/${post.id}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.65,
    }));

    return [...staticRoutes, ...tourRoutes, ...blogRoutes];
}
