'use client'
import { useState } from "react"
import Image from "next/image";
import Link from "next/link";
import { VT323, Silkscreen } from "next/font/google";
import { MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from "react-icons/md";


const vt323 = VT323({
  subsets: ["latin"],
  weight: "400",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: "400",
});



export default function HomeSection() {
  return (
    <>
      <section id="Home" className="flex flex-row gap-10 items-center p-8 h-[700px] bg-[url('/Images/bg-img.png')] 
      pl-[8%] pt-[8%] border-b-2 border-dashed border-blue-400 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

        {/* Left Side */}
        <div>
          <h1 className={`text-6xl font-bold text-amber-700 leading-tight ${silkscreen.className}`}>
            WELCOME
            <br />
            <span className="text-amber-400">TO MY</span>
            <br />
            PIXEL WORLD!
          </h1>

          <div className="border-t-2 border-dashed border-gray-500 my-6"></div>

          <p className={`text-gray-700 text-lg ${vt323.className}`}>
            A tiny corner on the internet made with HTML & lots of Love ❤️
            <br />
            This was a fun experience for me and I hope you enjoyed the fruits of my labour.
            You are always welcome to to just take a detour or get updates of what's going on in my life.
          </p> 
                        <Image
                        src="/Images/gomaheartarrow.gif"
                        alt="gomaheartarrow"
                        width={40}
                        height={40}
                        />


          <div className="flex flex-col gap-9 mt-6 space-y-2 text-gray-600">
            <p>Best viewed in 1024×768 💛💛💛 <br />
            Last updated: May 20, 2024</p>

              <Link href="/"
                className="h-[30px] w-[150px] px-4 text-[#0a77c0] text-[12px] font-semibold flex flex-row gap-1 items-center uppercase">
                <MdOutlineKeyboardArrowLeft className="text-[25px]" /> Cover Page
              </Link>
  

          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <Image
            src="/Images/desk-imgg.png"
            alt="desk-img"
            width={1800}
            height={1200}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>


      </section>


    </>
  );
}