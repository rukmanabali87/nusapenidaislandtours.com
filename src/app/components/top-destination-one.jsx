'use client'
import React from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

import { topDestination } from "../data/data";

const TinySlider = dynamic(() =>import('tiny-slider-react'),{ssr:false})
import 'tiny-slider/dist/tiny-slider.css';

export default function TopDestinationOne(){

    const settings = {
        container: '.tiny-five-item',
        controls: true,
        mouseDrag: true,
        loop: true,
        rewind: true,
        autoplay: false,
        autoplayButtonOutput: false,
        autoplayTimeout: 3000,
        navPosition: "bottom",
        controlsText: ['<i class="mdi mdi-chevron-left "></i>', '<i class="mdi mdi-chevron-right"></i>'],
        nav: false,
        speed: 400,
        gutter: 0,
        responsive: {
            1025: {
                items: 5
            },

            992: {
                items: 4
            },

            767: {
                items: 3
            },

            425: {
                items: 1
            },
        },
      };

    return(
        <div className="container relative">
            <div className="grid grid-cols-1 pb-8 text-center">
                <h3 className="mb-6 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">Top Destinations</h3>

                <p className="text-slate-400 max-w-xl mx-auto">Planning for a trip? We will organize your trip with the best places and within best budget!</p>
            </div>

            <div className="grid grid-cols-1 relative mt-6">
                <div className="tiny-five-item">
                    <TinySlider settings={settings}>
                        {topDestination.map((item,index)=>{
                            return(
                                <div className="tiny-slide" key={index}>
                                    <Link href={item.link || "/packages"} className="group relative block overflow-hidden rounded-lg shadow dark:shadow-gray-800 m-2">
                                        <Image src={item.image} width={0} height={0} sizes="(max-width: 768px) 80vw, 25vw" style={{width:'100%', height:'288px'}} className="w-full h-72 object-cover scale-100 group-hover:scale-105 duration-500" alt={item.place}/>
                                        <div className="absolute inset-0 bg-linear-to-b from-transparent via-slate-900/20 to-slate-900/85"></div>
                                        <div className="absolute p-4 bottom-0 start-0">
                                            <span className="text-lg font-semibold text-white group-hover:text-primary duration-300">{item.place}</span>
                                        </div>
                                    </Link>
                                </div>
                            )
                        })}
                    </TinySlider>
                </div>
            </div>
        </div>
    )
}