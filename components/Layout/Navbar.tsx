'use client';
import { useState, useRef } from "react";
import Link from "next/link";
import HomeSection from "@/components/Pages/HomePage/page";
import About from "@/components/Pages/AboutPage/page";
import { VT323, Silkscreen, Patrick_Hand } from "next/font/google";

const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: "400",
});


export default function Navbar() {
  const clickSound = useRef<HTMLAudioElement>(null);

  const playClick = () => {
  if (!clickSound.current) return;

  // Start from the beginning every click
  clickSound.current.currentTime = 0;

  // Play the sound
  clickSound.current.play();
};

const handleClick = () => {
  playClick();
};


  return (
    <div className={`w-full h-[40px] bg-[#BFD9FF] rounded-[2px] flex flex-row justify-evenly items-center fixed top-0 z-50 ${silkscreen.className}`}>

      {/* Home Tab */}
      <div className="inline-block border-2 w-auto border-[#E2B84B] hover:border-[#4D7FC7] rounded-[2px]">
        <Link
          href='/Home'
          onClick={handleClick}
          className="flex h-[25px] w-[120px] items-center justify-center text-black font-bold text-[12px] border-2 border-[#f8e0a4] border-b-0 border-r-0 rounded-[2px] bg-[#E2B84B] hover:bg-[#7aaaed] hover:border-[#BFD9FF] cursor-pointer">
          Home
        </Link>
      </div>

      {/* About Tab */}
      <div className="inline-block border-2 w-auto border-[#E2B84B] hover:border-[#4D7FC7] rounded-[2px]">
        <Link
          href='/About'
          onClick={handleClick}
          className="flex h-[25px] w-[120px] items-center justify-center text-black font-bold text-[12px] border-2 border-[#f8e0a4] border-b-0 border-r-0 rounded-[2px] bg-[#E2B84B] hover:bg-[#7aaaed] hover:border-[#BFD9FF] cursor-pointer"
        >
          About
        </Link>
      </div>

      {/* Projects Tab */}
     <div className="inline-block border-2 w-auto border-[#E2B84B] hover:border-[#4D7FC7] rounded-[2px]">
        <Link
          href='/Projects'
          onClick={handleClick}
          className="flex h-[25px] w-[120px] items-center justify-center text-black font-bold text-[12px] border-2 border-[#f8e0a4] border-b-0 border-r-0 rounded-[2px] bg-[#E2B84B] hover:bg-[#7aaaed] hover:border-[#BFD9FF] cursor-pointer"
        >
          Projects
        </Link>
      </div>

       {/* Projects Tab */}
     <div className="inline-block border-2 w-auto border-[#E2B84B] hover:border-[#4D7FC7] rounded-[2px]">
        <Link
          href='/Guestbook'
          onClick={handleClick}
          className="flex h-[25px] w-[120px] items-center justify-center text-black font-bold text-[12px] border-2 border-[#f8e0a4] border-b-0 border-r-0 rounded-[2px] bg-[#E2B84B] hover:bg-[#7aaaed] hover:border-[#BFD9FF] cursor-pointer"
        >
          Guestbook
        </Link>
      </div>

      {/* Contact Tab */}
     <div className="inline-block border-2 w-auto border-[#E2B84B] hover:border-[#4D7FC7] rounded-[2px]">
        <Link
          href='/Contact'
          onClick={handleClick}
          className="flex h-[25px] w-[120px] items-center justify-center text-black font-bold text-[12px] border-2 border-[#f8e0a4] border-b-0 border-r-0 rounded-[2px] bg-[#E2B84B] hover:bg-[#7aaaed] hover:border-[#BFD9FF] cursor-pointer"
        >
          Contact
        </Link>
      </div>

      <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
    </div>

  );
}