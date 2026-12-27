import { Suspense } from "react";
import Link from "next/link";
import PackagesClient from "@/app/components/packages-client";
import { products, getLowestPrice, getLowestPriceUsd } from "@/app/data/product";

export const metadata = {
    title: "All Private Nusa Penida Tour Packages | Nusa Penida Island Tours",
    description:
        "Compare all 6 all-inclusive private Nusa Penida & Nusa Lembongan day tour packages from Bali. Fast boat, private AC car, lunch & full travel insurance included.",
    alternates: {
        canonical: "/packages",
    },
};

function ServerPackagesFallback() {
    return (
        <main className="container py-24">
            <h1 className="text-3xl font-bold text-center mb-8">All Private Tour Packages</h1>
            <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
                {products.map((item) => (
                    <article key={item.id} className="p-5 rounded-xl border border-slate-200">
                        <h2 className="text-lg font-semibold">
                            <Link href={`/tours/${item.slug}`}>{item.productData.title}</Link>
                        </h2>
                        <p className="text-sm text-slate-500 mt-2">{item.productData.desc1}</p>
                        <p className="text-primary font-bold mt-3">
                            From IDR {getLowestPrice(item.slug).toLocaleString("id-ID")} (~USD ${getLowestPriceUsd(item.slug)})
                        </p>
                    </article>
                ))}
            </div>
        </main>
    );
}

export default function Page() {
    return (
        <Suspense fallback={<ServerPackagesFallback />}>
            <PackagesClient />
        </Suspense>
    );
}
