import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import Navbar from "../../components/navbar";
import Blogs from "../../components/blogs";
import BlogSidebar from "../../components/blog-sidebar";
import Footer from "../../components/footer";
import Switcher from "../../components/switcher";

import { blogData } from "../../data/data";
import { SITE_URL } from "@/lib/config";
import { HiChevronRight } from "react-icons/hi";
import { FiArrowRight } from "react-icons/fi";

export function generateStaticParams() {
    return blogData.map((post) => ({
        id: String(post.id),
    }));
}

export async function generateMetadata({ params }) {
    const { id } = await params;
    const data = blogData.find((item) => item.id === Number(id));

    if (!data) {
        return {
            title: "Article Not Found | Nusa Penida Island Tours",
        };
    }

    return {
        title: `${data.title} | Nusa Penida Island Tours`,
        description: data.desc,
        alternates: {
            canonical: `/blog-detail/${data.id}`,
        },
        openGraph: {
            title: data.title,
            description: data.desc,
            url: `${SITE_URL}/blog-detail/${data.id}`,
            siteName: "Nusa Penida Island Tours",
            images: [
                {
                    url: `${SITE_URL}${data.image}`,
                    width: 1200,
                    height: 630,
                    alt: data.title,
                },
            ],
            type: "article",
        },
    };
}

export default async function BlogDetail({ params }) {
    const { id } = await params;
    const data = blogData.find((item) => item.id === Number(id));

    if (!data) return notFound();

    const articleJsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": data.title,
        "description": data.desc,
        "image": `${SITE_URL}${data.image}`,
        "url": `${SITE_URL}/blog-detail/${data.id}`,
        "author": {
            "@type": "Organization",
            "name": "Nusa Penida Island Tours",
            "url": SITE_URL,
        },
        "publisher": {
            "@type": "Organization",
            "name": "Nusa Penida Island Tours (PT. Rejeki Utama Kencana)",
            "logo": {
                "@type": "ImageObject",
                "url": `${SITE_URL}/images/logo-nusa-penida-dark.png`,
            },
        },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
            />
            <Navbar navclass="defaultscroll is-sticky" navlight={true} manuclass="!justify-end nav-light" />
            <section className="relative table w-full items-center py-36 bg-[url('/images/bg/cta.jpg')] bg-center bg-no-repeat bg-cover">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/80 to-slate-900"></div>
                <div className="container relative">
                    <div className="grid grid-cols-1 pb-8 text-center mt-10 max-w-3xl mx-auto">
                        <h1 className="text-3xl md:text-4xl leading-normal tracking-wide font-bold text-white">
                            {data.title}
                        </h1>

                        <ul className="list-none mt-6">
                            <li className="inline-block text-white/60 mx-4 text-sm">
                                <span className="text-white font-semibold block">Author</span>
                                <span>Local Island Team</span>
                            </li>
                            <li className="inline-block text-white/60 mx-4 text-sm">
                                <span className="text-white font-semibold block">Published</span>
                                <span>{data.date}</span>
                            </li>
                            <li className="inline-block text-white/60 mx-4 text-sm">
                                <span className="text-white font-semibold block">Reading Time</span>
                                <span>{data.readTime || "4 Min Read"}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="absolute text-center z-10 bottom-5 start-0 end-0 mx-3">
                    <ul className="tracking-[0.5px] mb-0 inline-block">
                        <li className="inline-block uppercase text-[13px] font-bold text-white/60 hover:text-white">
                            <Link href="/">Home</Link>
                        </li>
                        <li className="inline-block text-base text-white/50 mx-0.5">
                            <HiChevronRight className="text-xl inline-block align-middle" />
                        </li>
                        <li className="inline-block uppercase text-[13px] font-bold text-white/60 hover:text-white">
                            <Link href="/blogs">Guides</Link>
                        </li>
                        <li className="inline-block text-base text-white/50 mx-0.5">
                            <HiChevronRight className="text-xl inline-block align-middle" />
                        </li>
                        <li className="inline-block uppercase text-[13px] font-bold text-white" aria-current="page">
                            Article
                        </li>
                    </ul>
                </div>
            </section>

            <section className="relative md:py-24 py-16">
                <div className="container">
                    <div className="grid md:grid-cols-12 grid-cols-1 gap-8">
                        <article className="lg:col-span-8 md:col-span-6">
                            <div className="relative overflow-hidden rounded-xl shadow dark:shadow-gray-800 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                                <div className="relative w-full h-72 sm:h-96">
                                    <Image
                                        src={data.image}
                                        alt={data.title}
                                        fill
                                        priority
                                        sizes="(max-width: 768px) 95vw, 65vw"
                                        className="object-cover object-center"
                                    />
                                </div>

                                <div className="p-6 sm:p-8 space-y-4">
                                    {(data.paragraphs || [data.desc]).map((para, idx) => (
                                        <p key={idx} className="text-slate-600 dark:text-slate-300 leading-relaxed">
                                            {para}
                                        </p>
                                    ))}

                                    {data.quote && (
                                        <blockquote className="text-slate-700 dark:text-slate-200 italic border-s-4 border-primary bg-slate-50 dark:bg-slate-800/60 rounded-e-lg my-6 p-4 text-sm leading-relaxed">
                                            &ldquo;{data.quote}&rdquo;
                                        </blockquote>
                                    )}

                                    {data.recommendedSlug && (
                                        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                            <div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                                                    Recommended Private Package
                                                </span>
                                                <h3 className="text-lg font-semibold mt-0.5">
                                                    {data.recommendedTitle}
                                                </h3>
                                            </div>
                                            <Link
                                                href={`/tours/${data.recommendedSlug}`}
                                                className="py-2.5 px-5 inline-flex items-center justify-center gap-2 rounded-md bg-primary hover:bg-primary/90 text-white text-sm font-semibold shrink-0"
                                            >
                                                <span>Check Price</span>
                                                <FiArrowRight className="size-4" />
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </article>

                        <BlogSidebar />
                    </div>
                </div>

                <Blogs />
            </section>
            <Footer />
            <Switcher />
        </>
    );
}
