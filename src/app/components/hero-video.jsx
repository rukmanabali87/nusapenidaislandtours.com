'use client'
import React, { useEffect, useState } from "react";
import Image from "next/image";

export default function HeroVideo() {
    const [showDesktopVideo, setShowDesktopVideo] = useState(false);

    useEffect(() => {
        const isDesktop = window.innerWidth >= 768;
        const saveData = Boolean(navigator.connection && navigator.connection.saveData);
        if (isDesktop && !saveData) {
            setShowDesktopVideo(true);
        }
    }, []);

    return (
        <>
            <Image
                src="/images/bg/wide-view-kelingking-beach.jpg"
                alt="Kelingking Beach Cliff Viewpoint Nusa Penida"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
            />
            {showDesktopVideo && (
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="/images/bg/wide-view-kelingking-beach.jpg"
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="/videos/landing-page.mp4" type="video/mp4" />
                </video>
            )}
        </>
    );
}
