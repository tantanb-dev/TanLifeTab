'use client'
import { useState } from "react"
import Image from "next/image";
import Link from "next/link";
import { VT323, Silkscreen } from "next/font/google";
import Navbar1 from "@/components/Layout/navbar1";
import GuestbookSection from "@/components/Pages/GuestbookPage/page"
import TabButtons from "@/components/Ui/TabButtons";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { BiSolidContact } from "react-icons/bi";



const vt323 = VT323({
    subsets: ["latin"],
    weight: "400",
});

const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: "400",
});



export default function ContactSection() {
    return (
        <>
            <section id="Contact" className="w-full h-screen bg-[url('/Images/bg-img.png')] border-b-3 border-dashed border-blue-500 hidden md:block">
                <h3 className={`text-amber-700 text-5xl font-bold py-[5%] px-[8%] flex flex-row gap-3 items-center uppercase ${silkscreen.className}`}>

                    <BiSolidContact className="text-blue-400 mx-[1%] shadow-black/60 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"/>

                    Contact

                    </h3>

               
            </section> 
        </>
    );
}