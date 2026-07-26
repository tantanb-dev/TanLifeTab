'use client'
import { useState } from "react"
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import { Patrick_Hand, Pixelify_Sans } from "next/font/google";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import Button from "@/components/Ui/Button";
import LeftSection from "@/components/Sections/Left";
import MiddleSection from "@/components/Sections/Middle";
import RightSection from "@/components/Sections/Right";
import Taskbar from "@/components/Layout/Taskbar";


const Patrick = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
});

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default function CoverPage() {
  return (
    <>

      
      <div className="bg-[url('/Images/bg3-img.png')] w-screen h-screen">
        
        {/* Main Container */}
        <div className="flex flex-row gap-[25px] py-8 justify-center">


          <LeftSection />
          <MiddleSection />
          <RightSection />

        </div>

        <Taskbar />
      </div>
    </>
  );
}