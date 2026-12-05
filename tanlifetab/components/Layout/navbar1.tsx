'use client'
import { useRef } from "react";
import { pixeloid } from "@/lib/fonts";

type Navbar1Props = {
  activeSection: string;
};

export default function Navbar1({ activeSection }: Navbar1Props) {
  // --- Sound Logic ---
  const clickSound = useRef<HTMLAudioElement>(null)

  const playClick = () => {
    if (!clickSound.current) return
    clickSound.current.currentTime = 0
    clickSound.current.play()
  }

  const handleClick = () => {
    playClick()
  }


  const links = [
    { name: "🏠 Home", href: "/Home", id: "Home" },
    { name: "👤 About", href: "/About", id: "About" },
    { name: "📁 Projects", href: "/Projects", id: "Projects" },
    { name: "📖 Guestbook", href: "/Guestbook", id: "Guestbook" },
    { name: "📧 Contact", href: "/Contact", id: "Contact" },
  ];

  return (
    <nav className={`w-[80%] h-12 bg-[#b3d9ff] border-2 border-t-white border-l-white border-b-[#80b8f0] border-r-[#8280f0] rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,0.15)] shadow-[#2c2c2c]/80 flex flex-row justify-evenly items-center fixed ml-[10%] top-3 z-50 uppercase ${pixeloid.className}`}>

      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={handleClick}
          className={`w-40 py-1 text-center text-[14px] cursor-pointer select-none rounded-lg transition-transform duration-75 hover:scale-105 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)] shadow-[#2c2c2c]/70 active:border-t-[#8091f0] active:border-l-[#8091f0] active:border-b-white active:border-r-white 
        ${activeSection === link.id ? "bg-[#ffffff] text-[#1b68dc] border border-[#8091f0]" : "text-[#E2B84B] border-2 border-t-white border-l-white border-b-[#8091f0] border-r-[#8091f0]"}`}
        >
        {link.name} 
        </a>
      ))}

      <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
    </nav>
  );
}