/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    poweredByHeader: false,
    compress: true,
    images: {
        formats: ['image/avif', 'image/webp'],
        minimumCacheTTL: 2592000,
    },
    async redirects() {
        return [
            {
                source: '/tours',
                destination: '/packages',
                permanent: true,
            },
            {
                source: '/tour/:slug',
                destination: '/tours/:slug',
                permanent: true,
            },
            {
                source: '/sitemap-0.xml',
                destination: '/sitemap.xml',
                permanent: true,
            },
            {
                source: '/blog-detail',
                destination: '/blogs',
                permanent: true,
            },
            {
                source: '/blog-standard',
                destination: '/blogs',
                permanent: true,
            },
        ];
    },
};

export default nextConfig;
