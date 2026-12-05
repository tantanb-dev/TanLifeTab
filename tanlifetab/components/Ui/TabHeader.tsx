'use client'
import { useState, useRef } from "react";
import Link from "next/link";
import { BiUser,BiMinus,BiWindow,BiX } from "react-icons/bi";
import { Silkscreen } from "next/font/google";


const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: "400",
});


export default function Header() {
  
    return (
        <div className="w-[240px] h-[25px] bg-blue-400 flex flex-row my-1 mx-1 items-center px-2 text-black border-1 border-blue-400 rounded-[2px] justify-between">

            <div className="flex flex-row gap-[5px]">
                <BiUser className="text-[#E2B84B]" />
                <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Profile.exe</h3>
                </div>

                <div className="flex flex-row gap-[5px]">

              <div className="border-1 border-black rounded-[1px] text-black">
                <BiMinus className="bg-[#E2B84B] border-2 border-[#BFD9FF] border-b-0 border-r-0 cursor-not-allowed"/>
                </div> 

                <div className="border-1 border-black rounded-[1px] text-black">
                <BiWindow className="bg-[#E2B84B] border-2 border-[#BFD9FF] border-b-0 border-r-0 cursor-not-allowed"/>
                </div> 

                <div className="border-1 border-black rounded-[1px] text-black">
                <BiX className="bg-[#E2B84B] border-2 border-[#BFD9FF] border-b-0 border-r-0 cursor-not-allowed"/>
                </div>

            </div>
            </div>
    );
    }