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
import '@hackernoon/pixel-icon-library/fonts/iconfont.css';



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

    const writingFolders = [
        {
            Image: <i className="hn hn-folder-solid text-5xl text-amber-300 stroke-current  
                            [text-shadow:-1px_-1px_0_#000,_1px_-1px_0_#000,_-1px_1px_0_#000,_1px_1px_0_#000]"></i>,
            name: "Writing",
            description: "A folder of all my written works",
            amount: "5 Projects",
        },
    ]

    const writings = [
        {
            name: "Her Sun & His Moon",
            type: "Poetry Collection",
            status: " ✅ Completed",
            statusColour: "text-blue-400",
            image: "/Images/HS&HM-bookcover.png",
            synopsis:
                "A poetry story about two friends at the crossroad of unrequited love and friendship.",
        },
    ]


    const codingFolders = [
        {
            Image: <i className="hn hn-folder-solid text-5xl text-amber-300 stroke-current  
                            [text-shadow:-1px_-1px_0_#000,_1px_-1px_0_#000,_-1px_1px_0_#000,_1px_1px_0_#000]"></i>,
            name: "Coding",
            description: "A folder of al my coding projects",
            amount: "5 Projects",
        },
    ]

    const hardwareFolders = [
        {
            Image: <i className="hn hn-folder-solid text-5xl text-amber-300 stroke-current  
                            [text-shadow:-1px_-1px_0_#000,_1px_-1px_0_#000,_-1px_1px_0_#000,_1px_1px_0_#000]"></i>,
            name: "Hardware",
            description: "A folder of al my hardware projects",
            amount: "2 Projects",
        },
    ]

    return (
        <>
            <section id="Projects" className="w-full h-[120vh] bg-[url('/Images/bg-img.png')] border-b-3 border-dashed border-blue-500 hidden md:block">
                <div className="flex flex-col gap-2 py-[4%] px-[8%]">

                    {/*Main Contaienr */}
                    <div
                        className="h-[90vh] w-[80vw] mx-[2%] my-[2%] shrink-0 bg-[#b7d8fb] border-[#041f4b] border-2 rounded-[4px] flex flex-col gap-3 
                        shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1]"
                    >

                        {/* Window header */}
                        <div className="inline-block border border-[#E2B84B] rounded-[2px]">

                            {/* Yellow title bar */}
                            <div className="w-full h-[30px] bg-[#fbc43a] flex justify-between items-center p-2 border-2 border-[#f8e0a4] border-b-0 border-r-0">

                                {/* Window title */}
                                <h3 className={`text-white text-[12px] font-semibold ${silkscreen.className}`}>
                                    Projects.txt
                                </h3>

                                {/* Window buttons */}
                                <TabButtons />

                            </div>

                        </div>





                        {/* Loop through every writing project */}
                        {writingFolders.map((folder, index) => (

                            <div
                                key={index}
                                className="border-b-2 border-dashed pb-3">

                                <div className="flex flex-col gap-2 border-b-2 border-dashed p-2 mx-[3%]">

                                    <h3 className={`text-[24px] font-bold text-black uppercase ${pixeloid.className}`}>Projects</h3>

                                    <p className={`text-lg text-black leading-loose ${vt323.className}`}>Things I've written, built and engineered</p>

                                </div>



                                {/*Category Folder*/}
                                   <div className="flex flex-row mt-2 gap-2 items-center m-[2%] px-3">

                                      <i className="hn hn-folder-solid text-xl text-amber-300 stroke-current  
                            [text-shadow:-1px_-1px_0_#000,_1px_-1px_0_#000,_-1px_1px_0_#000,_1px_1px_0_#000]"></i>

                                <h3 className={`text-[12px] font-bold text-black uppercase ${pixeloid.className}`}>Browse by Category</h3>

                            </div>


                                {/* Container of all the Folders */}
                                <div className="flex flex-row justify-between">

                                    <div className="border-2 border-black/70 w-[155px] h-[155px] mx-[4%]">

                                        <div className="flex flex-col items-center justify-center mt-[10px] gap-1">

                                            {folder.Image}

                                            <h3 className={`text-[12px] font-bold text-black text-center ${pixeloid.className}`}>
                                                {folder.name}
                                            </h3>

                                            <p className={`text-[14px] text-black text-center text-wrap w-[100px] ${vt323.className}`}>
                                                {folder.description}
                                            </p>

                                            <p className={`text-[14px] text-black text-center ${vt323.className}`}>
                                                {folder.amount}
                                            </p>

                                        </div>

                                    </div>



                                    <div className="border-2 border-black/70 w-[155px] h-[155px] mx-[4%]">

                                        <div className="flex flex-col items-center justify-center mt-[10px] gap-1">

                                            {codingFolders[0].Image}

                                            <h3 className={`text-[12px] font-bold text-black text-center ${pixeloid.className}`}>
                                                {codingFolders[0].name}
                                            </h3>

                                            <p className={`text-[14px] text-black text-center text-wrap w-[100px] ${vt323.className}`}>
                                                {codingFolders[0].description}
                                            </p>

                                            <p className={`text-[14px] text-black text-center ${vt323.className}`}>
                                                {codingFolders[0].amount}
                                            </p>

                                        </div>

                                    </div>



                                    <div className="border-2 border-black/70 w-[155px] h-[155px] mx-[4%]">

                                        <div className="flex flex-col items-center justify-center mt-[10px] gap-1">

                                            {hardwareFolders[0].Image}

                                            <h3 className={`text-[12px] font-bold text-black text-center ${pixeloid.className}`}>
                                                {hardwareFolders[0].name}
                                            </h3>

                                            <p className={`text-[14px] text-black text-center text-wrap w-[100px] ${vt323.className}`}>
                                                {hardwareFolders[0].description}
                                            </p>

                                            <p className={`text-[14px] text-black text-center ${vt323.className}`}>
                                                {hardwareFolders[0].amount}
                                            </p>

                                        </div>

                                    </div>



                                </div>
                            </div>
                        ))}



                        <div className="flex flex-col gap-1">
                            <div className="flex flex-row mt-2 gap-2 items-center m-[2%] px-3">

                                <i className="hn hn-star-solid text-xl text-amber-300 stroke-current  
                            [text-shadow:-1px_-1px_0_#000,_1px_-1px_0_#000,_-1px_1px_0_#000,_1px_1px_0_#000]"></i>

                                <h3 className={`text-[12px] font-bold text-black uppercase ${pixeloid.className}`}>Recent Projects</h3>

                            </div>



                            {/* Writing Project Container */}
                            <div className="flex flex-row justify-between pl-[5%] pr-[3%]">


                                {/* First Project */}
                                <div className="h-[200px] w-[250px] shrink-0 bg-[#b7d8fb] border-[#041f4b] border-2 rounded-[4px] flex flex-col 
                                ">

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


                                    {/* Content */}
                                    <div className="w-[155px] h-[155px] p-4 ml-[18%] mt-1">

                                        {/* Book cover */}
                                        {/* main Container */}
                                        <div className="relative group
                                                       overflow-hidden rounded-[4px] bg-[#ffffff] h-[120px] w-[120px] 
                                                       shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] cursor-pointer">

                                            {/* Image */}
                                            <Image
                                                src="/Images/HS&HM-bookcover.png"
                                                alt="Hardware Project"
                                                fill
                                                className="transition-transform duration-300 group-hover:scale-105"
                                            />

                                            {/* Dark Overlay */}
                                            <div
                                                className="absolute inset-0
                                                  bg-black/70
                                                  opacity-0
                                                  group-hover:opacity-100
                                                  transition-opacity duration-300
                                                  flex flex-col justify-center items-center
                                                  text-white text-[10px]
                                                  text-center p-2"
                                            >
                                                <h3 className="font-bold mb-1">Hardware</h3>

                                                <p>
                                                    Building my very own tech devices.
                                                </p>
                                            </div>
                                        </div>

                                    </div>

                                </div>



                                {/* Second Project */}
                                <div className="h-[200px] w-[250px] shrink-0 bg-[#b7d8fb] border-[#041f4b] border-2 rounded-[4px] flex flex-col 
                                ">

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


                                    {/* Content */}
                                    <div className="w-[155px] h-[155px] p-4 ml-[18%] mt-1">

                                        {/* Book cover */}
                                        {/* main Container */}
                                        <div className="relative group
                                                       overflow-hidden rounded-[4px] bg-[#ffffff] h-[120px] w-[120px] 
                                                       shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] cursor-pointer">

                                            {/* Image */}
                                            <Image
                                                src="/Images/HS&HM-bookcover.png"
                                                alt="Hardware Project"
                                                fill
                                                className="transition-transform duration-300 group-hover:scale-105"
                                            />

                                            {/* Dark Overlay */}
                                            <div
                                                className="absolute inset-0
                                                  bg-black/70
                                                  opacity-0
                                                  group-hover:opacity-100
                                                  transition-opacity duration-300
                                                  flex flex-col justify-center items-center
                                                  text-white text-[10px]
                                                  text-center p-2"
                                            >
                                                <h3 className="font-bold mb-1">Hardware</h3>

                                                <p>
                                                    Building my very own tech devices.
                                                </p>
                                            </div>
                                        </div>

                                    </div>

                                </div>



                                {/*Third project */}
                                <div className="h-[200px] w-[250px] shrink-0 bg-[#b7d8fb] border-[#041f4b] border-2 rounded-[4px] flex flex-col 
                                ">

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


                                    {/* Content */}
                                    <div className="h-[155px] p-4 ml-[18%] mt-1">

                                        {/* Book cover */}
                                        {/* main Container */}
                                        <div className="relative group
                                                       overflow-hidden rounded-[4px] bg-[#ffffff] h-[120px] w-[120px] 
                                                       shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] cursor-pointer">

                                            {/* Image */}
                                            <Image
                                                src="/Images/HS&HM-bookcover.png"
                                                alt="Hardware Project"
                                                fill
                                                className="transition-transform duration-300 group-hover:scale-105"
                                            />

                                            {/* Dark Overlay */}
                                            <div
                                                className="absolute inset-0
                                                  bg-black/70
                                                  opacity-0
                                                  group-hover:opacity-100
                                                  transition-opacity duration-300
                                                  flex flex-col justify-center items-center
                                                  text-white text-[10px]
                                                  text-center p-2"
                                            >
                                                <h3 className="font-bold mb-1">Hardware</h3>

                                                <p>
                                                    Building my very own tech devices.
                                                </p>
                                            </div>
                                        </div>

                                    </div>

                                </div>




                            </div>
                            <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
                        </div>




                    </div>
                </div>
            </section >

        </>

    );
}