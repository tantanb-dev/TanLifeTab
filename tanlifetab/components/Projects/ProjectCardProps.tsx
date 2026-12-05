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


type ProjectCardProps = {
    project: {
        image: string;
        name: string;
        type: string;
        status: string;
        statusColour: string;
        synopsis: string;
    };
};


export default function ProjectCard({ project }: ProjectCardProps) {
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
        <div className="flex flex-row overflow-x-scroll py-[4%] gap-8">
            {/* Projects Container */}
            <div
                className="h-[71vh] w-[350px] shrink-0 bg-[#b7d8fb] border-[#041f4b] border-2 rounded-[4px] flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] hover:scale-105 hover:-translate-y-2 transition duration-300"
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

                <div className="relative w-[220px] h-[250px] z-10 ml-[15%] my-2">
                    {/* Book cover */}
                    <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        className="absolute shadow-black/40 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
                    />

                    {/* Information */}
                    <div className="flex flex-col items-center text-center text-[#092142] gap-2">
                        {/* Book title */}
                        <h3 className="font-bold text-[16px]">
                            {project.name}
                        </h3>

                        {/* Book type */}
                        <p className={`flex items-center gap-1 ${Patrick.className}`}>
                            <GiNotebook />
                            {project.type}
                        </p>

                        {/* Status */}
                        <span className={`text-[12px] font-semibold ${project.statusColour}`}>
                            {project.status}
                        </span>

                        {/* Synopsis */}
                        <p className={`w-[290px] text-[16px] ${vt323.className}`}>
                            {project.synopsis}
                        </p>

                        {/* Divider */}
                        <span className="border border-dashed text-[#092142] mt-2 mx-3"></span>

                        {/* Bottom information */}
                        <div className="flex justify-around text-[#092142] mt-3 text-[12px] font-bold">
                            <p className="flex gap-1 items-center">
                                <PiBookOpenText />
                                36 Parts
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
                                Writing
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
                </div>
            </div>
            <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
        </div>
    );
}