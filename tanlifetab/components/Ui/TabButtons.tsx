'use client'
import { useState, useRef } from "react";
import Link from "next/link";
import { BiUser, BiMinus, BiWindow, BiX } from "react-icons/bi";


export default function Header() {
    return (
        <div className="flex flex-row gap-[5px]">

            <div className="border-1 border-black rounded-[2px] text-black">
                <BiMinus className="bg-[#E2B84B] border-2 border-[#f5e0ac] border-b-0 border-r-0 cursor-not-allowed" />
            </div>

            <div className="border-1 border-black rounded-[2px] text-black">
                <BiWindow className="bg-[#E2B84B] border-2 border-[#f5e0ac] border-b-0 border-r-0 cursor-not-allowed" />
            </div>

            <div className="border-1 border-black rounded-[2px] text-black">
                <BiX className="bg-[#E2B84B] border-2 border-[#f5e0ac] border-b-0 border-r-0 cursor-not-allowed" />
            </div>
        </div>
    );
}