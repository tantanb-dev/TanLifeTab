'use client'

// =======================================================
// Imports
// =======================================================
import Image from "next/image";
import Link from "next/link";

import { VT323, Silkscreen } from "next/font/google";
import { MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from "react-icons/md";


// =======================================================
// Fonts Configuration
// =======================================================
const vt323 = VT323({
    subsets: ["latin"],
    weight: "400",
});

const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: "400",
});


export default function HomeSection() {

    // --------------------------------- Main Render ------------------------------
    
    return (
        <>
            {/* ------------------------------- HOME SECTION --------------------------- */}
            <section id="Home" className={`
                flex flex-row gap-10 items-center p-8 h-175 
                bg-[url('/Images/bg-img.png')] pl-[8%] pt-[8%] 
                border-b-2 border-dashed border-blue-400 
                [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden
            `}>

                {/* Left Side Content */}
                <div className="flex flex-col justify-center max-w-lg">
                    
                    {/* Heading */}
                    <h1 className={`text-6xl font-bold text-amber-700 leading-tight ${silkscreen.className}`}>
                        WELCOME
                        <br />
                        <span className="text-amber-400">TO MY</span>
                        <br />
                        PIXEL WORLD!
                    </h1>

                    {/* Divider */}
                    <div className="border-t-2 border-dashed border-gray-500 my-6"></div>

                    {/* Description */}
                    <p className={`text-gray-700 text-lg mb-4 ${vt323.className}`}>
                        A tiny corner on the internet made with HTML & lots of Love ❤️
                        <br />
                        This was a fun experience for me and I hope you enjoyed the fruits of my labour.
                        You are always welcome to take a detour or get updates of whats going on in my life.
                    </p>

                    {/* Decorative GIF */}
                    <Image
                        src="/Images/gomaheartarrow.gif"
                        alt="goma-heart-arrow"
                        width={40}
                        height={40}
                        className="mb-4"
                    />

                    {/* Loading Text & Navigation */}
                    <div className={`flex flex-col gap-4 mt-2 text-gray-600 ${vt323.className}`}>
                        <p className="text-xl animate-pulse">Loading...</p>

                        <Link 
                            href="/"
                            className="h-8 w-auto px-2 text-[#0a77c0] text-md font-semibold flex flex-row gap-1 items-center uppercase hover:text-[#085d96] transition-colors"
                        >
                            <MdOutlineKeyboardArrowLeft className="text-[25px]" /> 
                            Cover Page
                        </Link>
                    </div>
                </div>

                {/* Right Side Image */}
                <div className="flex justify-center flex-1">
                    <Image
                        src="/Images/desk-imgg.png"
                        alt="retro-desk-setup"
                        width={700} /* Adjusted for better performance */
                        height={600}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="rounded-lg shadow-xl"
                    />
                </div>

            </section>
            {/* ------------------------------------ End ----------------------------------- */}
        </>
    );
}