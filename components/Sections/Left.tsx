'use client'

import { useRef, useState } from "react";

import TabHeader from "@/components/Ui/TabHeader";
import ProfileBox from "@/components/Ui/ProfileBox";
import TabButtons from "@/components/Ui/TabButtons";
import Image from 'next/image';
import { BiHeart, BiSolidHeart, BiUser, BiSolidSave } from "react-icons/bi";
import { Patrick_Hand, Pixelify_Sans, Silkscreen } from "next/font/google";
import { VT323 } from "next/font/google";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import Button from "@/components/Ui/Button";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import Player from "../Ui/MusicControls";
import {
    IoPauseSharp,
    IoPlaySharp,
    IoPlayBackSharp,
    IoPlayForwardSharp,
} from "react-icons/io5";

const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: ["400", "700"],
});

const Patrick = Patrick_Hand({
    subsets: ["latin"],
    weight: "400",
});

const vt323 = VT323({
    subsets: ["latin"],
    weight: "400",
});

const pixelify = Pixelify_Sans({
    variable: "--font-pixelify",
    subsets: ["latin"],
    weight: ["400", "500", "700"],
});


export default function LeftSection() {
     
    return (

        <div className="flex flex-col gap-3 h-[90vh]">

            {/*Profile Container*/}
            <div className="h-[47vh] w-[250px] bg-[#BFD9FF] flex flex-col">
                <TabHeader />
                <ProfileBox />

                <div className="border-2 border-t-0 border-[#80b1fa] w-[240px] ml-[5px] h-[20vh]">
                    <h3 className="text-[#f3b818] text-center font-semibold mt-2 shadow-sm">TanTan B</h3>

                    <div className="flex flex-wrap gap-5 px-[5px] py-2">
                        <div className={`flex flex-col text-[#0c3479] text-[17px] px-2 ${vt323.className}`}>
                            <span className="font-semibold">Level :</span>
                            <span className="font-semibold">Class :</span>
                            <span className="font-semibold">Mood  :</span>
                            <span className="font-semibold">HP    :</span>
                        </div>

                        <div className={`flex flex-col text-[#0c3479] text-[17px] px-2 ${Patrick.className}`}>
                            <span className="font-semibold">18</span>
                            <span className="font-semibold">Dreamer</span>
                            <span className="font-semibold">😁</span>
                            <span className="font-semibold">

                                <div className="flex flex-row text-blue-500 items-center text-[14px] gap-1 mt-[10px]">
                                    <BiSolidHeart className="text-yellow-300" />
                                    <BiSolidHeart className="text-yellow-300" />
                                    <BiSolidHeart className="text-yellow-300" />
                                    <BiSolidHeart className="text-white" />
                                </div>

                            </span>
                        </div>
                    </div>

                </div>


                <div className="border-2 border-t-0 border-[#80b1fa] w-[240px] ml-[5px]">
                    <div className={`flex flex-row text-[#0c3479] text-[16px] px-2 gap-2 ${Patrick.className}`}>
                        <span className="font-normal">Status:</span>
                        <span className="font-normal">● Online </span>
                    </div>
                </div>

            </div>


            {/*Music Container*/}
            <div className="h-40 w-62.5 bg-[#BFD9FF] overflow-hidden">
                {/* Tab Header */}
                <div className="h-6.25 bg-blue-400 flex flex-row m-1 items-center px-2 text-black border border-blue-400 rounded-xs justify-between">
                    <div className="flex flex-row gap-1.25">
                        <h3 className={`text-white font-semibold text-[10px] ${silkscreen.className}`}>Now Playing</h3>
                    </div>
                    <TabButtons />
                </div>

                <div className="h-31 m-1 pt-3 bg-[#032866] overflow-hidden">  
                    <Player />
                </div>
            </div>



            {/* Visitor-Count Container */}
            <div className="h-35 w-[250px] bg-[#BFD9FF]">
                {/* Tab Header */}
                <div className="w-[97%] h-[25px] bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border-1 border-blue-400 rounded-[2px] justify-between">
                    <div className="flex flex-row gap-[5px]">
                        <h3 className={`text-white font-semibold text-[10px] ${silkscreen.className}`}>Visitors</h3>
                    </div>
                    <TabButtons />
                </div>

                <div className="flex flex-col px-3 py-1">
                    <p className={`text-[#0c3479] text-[14px] font-semibold ${pixelify.className}`}>You are visitor number:</p>
                    <button className={`w-[150px] h-[40px] bg-[#021330] rounded-[5px] text-[#E2B84B] font-bold ${silkscreen.className}`}>1002334</button>
                    <p className={`text-[#0c3479] text-[14px] pt-2 font-semibold ${pixelify.className}`}>Thank you for visiting. :D</p>
                </div>

            </div>

        </div>


    );
}