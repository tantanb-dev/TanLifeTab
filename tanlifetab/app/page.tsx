'use client'


import { Patrick_Hand, Pixelify_Sans } from "next/font/google";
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
      {/* Main Container */}
      <main className="bg-[url('/Images/bg3-img.png')] bg-cover bg-center bg-no-repeat w-full h-screen scrollbar-none">

        {/* Content Wrapper */}
        <div className="w-full h-[95vh] flex flex-col xl:flex-row items-stretch gap-3 scrollbar-none mx-auto">
          <LeftSection />
          <MiddleSection />
          <RightSection />
        </div>


        {/* Taskbar */}
        <Taskbar 
          className="fixed bottom-0 left-0 w-full h-10 bg-[#084497] border-t-2 border-r-2 border-[#8bbbfebf] rounded-md z-50"
        />
      </main>

    </>
  );
}