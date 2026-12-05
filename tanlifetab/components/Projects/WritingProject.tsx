'use client'
import { useState, useRef } from "react"
import Image from "next/image";
import Link from "next/link"
import { VT323, Silkscreen, Patrick_Hand } from "next/font/google";
import Navbar1 from "@/components/Layout/navbar1";
import GuestbookSection from "@/components/Pages/GuestbookPage/page"
import TabButtons from "@/components/Ui/TabButtons";
import { GiNotebook } from "react-icons/gi";
import { pixeloid } from "@/lib/fonts";
import { PiBookOpenText } from "react-icons/pi";
import { FaPencilAlt } from "react-icons/fa";


const vt323 = VT323({
    subsets: ["latin"],
    weight: "400",
});

const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: "400",
});

const Patrick = Patrick_Hand({
    subsets: ["latin"],
    weight: "400",
});



export default function ProjectsSection() {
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

    // Store every writing project inside one array
    const writings = [
        {
            name: "Her Sun & His Moon",
            type: "Poetry Collection",
            status: " ✅ Completed",
            statusColour: "text-blue-400",
            image: "/Images/HS&HM-bookcover.png",
            synopsis:
                "A poetry story about two friends at the crossroad of unrequited love and friendship.",
            Chapters: "36 Parts",
            Category: "Writing"
        },

         {
            name: "A Devil's Angel",
            type: "Novel",
            status: "- Ongoing",
            statusColour: "text-amber-500",
            image: "/Images/ADA_bookcover.png",
            synopsis:
                "Raised to rule Hell. Yet chose to love Heaven's son.",
            Chapters: "50 + 1 Chapters",
            Category: "Writing"
        },

        {
            name: "Tag, You're It!",
            type: "Novella",
            status: "- Ongoing",
            statusColour: "text-amber-500",
            image: "/Images/TYI_bookcover.jpg",
            synopsis:
                "An eerie cycle of trapped ghostmonsters tagging humans to free their souls.",
            Chapters: "-- Chapters",
            Category: "Writing"
        },

        {
            name: "I Dare You",
            type: "Short Story",
            status: "✅ Completed",
            statusColour: "text-blue-400",
            image: "/Images/IDY_bookcover.png",
            synopsis:
                "A twisted game of 'I Dare' flipped the life of a teen after her best friend's death.",
            Chapters: "1 Chapter",
            Category: "Writing"
        },


        {
            name: "A Journal of a Tach Startup Journey",
            type: "Short Story",
            status: "- Ongoing",
            statusColour: "text-amber-500",
            image: "/Images/AJTSJ_bookcover.png",
            synopsis:
                "A twisted game of 'I Dare' flipped the life of a teen after her best friend's death.",
            Chapters: "-- Journal Entry",
            Category: "Writing"
        },

    ];


    return (
        <>
            <section id="Projects" className="w-full h-screen bg-[url('/Images/bg-img.png')] border-b-3 border-dashed border-blue-500 hidden md:block">
                <div className="flex flex-col gap-2 py-[4%] px-[8%]">

                    {/*Header */}
                    <div className="flex flex-row gap-2">
                        <Image
                            src="/TanLifeTab_web_design-Project.png"
                            alt="Profile"
                            width={53}
                            height={53}
                        />
                        <h3 className={`text-amber-700 text-5xl font-bold uppercase ${silkscreen.className}`}> Projects</h3>
                    </div>




                    {/* Projects Container */}
                    <div className="flex flex-row overflow-x-scroll 
                     [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-[4%] gap-8">

                        {/* First Project */}
                        {/* Loop through every writing project */}
                        {writings.map((writing, index) => (

                            // Create one project card for each object in the array
                            <div
                                key={index}
                                className="h-[71vh] w-[350px] shrink-0 bg-[#b7d8fb] border-[#041f4b] border-2 rounded-[4px] flex flex-col 
                                shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] hover:scale-105 hover:-translate-y-2 transition duration-300"
                            >

                                {/* Window header */}
                                <div className="inline-block border border-[#E2B84B] rounded-[2px]">

                                    {/* Yellow title bar */}
                                    <div className="w-full h-[30px] bg-[#fbc43a] flex justify-between items-center p-2 border-2 border-[#f8e0a4] border-b-0 border-r-0">

                                        {/* Window title */}
                                        <h3 className={`text-white text-[12px] font-semibold ${silkscreen.className}`}>
                                            Me.img
                                        </h3>

                                        {/* Window buttons */}
                                        <TabButtons />

                                    </div>

                                </div>



                                {/* Book cover */}
                                <div className="relative w-[220px] h-[250px] ml-[15%] my-2">

                                    <Image
                                        src={writing.image}
                                        alt={writing.name}
                                        fill
                                        className="absolute shadow-black/40 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
                                    />

                                </div>

                                {/* Information */}
                                <div className="flex flex-col items-center text-center text-[#092142] gap-2">

                                    {/* Book title */}
                                    <h3 className="font-bold text-[16px]">
                                        {writing.name}
                                    </h3>

                                    {/* Book type */}
                                    <p className={`flex items-center gap-1 ${Patrick.className}`}>

                                        <GiNotebook />

                                        {writing.type}

                                    </p>

                                    {/* Status */}
                                    <span className={`text-[12px] font-semibold ${writing.statusColour}`}>

                                        {writing.status}

                                    </span>

                                    {/* Synopsis */}
                                    <p className={`w-[290px] text-[16px] ${vt323.className}`}>

                                        {writing.synopsis}

                                    </p>

                                </div>

                                {/* Divider */}
                                <span className="border border-dashed text-[#092142] mt-2 mx-3"></span>

                                {/* Bottom information */}
                                <div className="flex justify-around text-[#092142] mt-3 text-[12px] font-bold">

                                    <p className="flex gap-1 items-center">

                                        <PiBookOpenText />

                                        {writing.Chapters}

                                    </p>

                                    <p className="flex gap-1 items-center">

                                        <Image
                                            src="/Icons/star-solid.svg"
                                            alt="star"
                                            width={10}
                                            height={10}
                                        />

                                        Featured

                                    </p>

                                    <p className="flex gap-1 items-center">

                                        <FaPencilAlt />

                                        {writing.Category}

                                    </p>

                                </div>

                                {/* Buttons */}
                                <div className="flex justify-around mt-5">

                                    <Link
                                        href=""
                                        onClick={handleClick}
                                        className="w-[120px] h-[30px] text-center bg-[#4D7FC7] border-2 border-black rounded-[2px] hover:bg-[#E2B84B]"
                                    >

                                        <p className="border-2 border-[#98b6fd] border-b-0 border-r-0 hover:border-[#f8e1a8]">

                                            Read

                                        </p>

                                    </Link>

                                    <Link
                                        href=""
                                        onClick={handleClick}
                                        className="w-[120px] h-[30px] text-center bg-[#929393] border-2 border-black rounded-[2px]"
                                    >

                                        <p className="border-2 border-[#b8baba] border-b-0 border-r-0">

                                            Info

                                        </p>

                                    </Link>

                                </div>

                            </div>

                        ))}


                    </div>
                    <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
                </div>
            </section>

        </>

    );
}