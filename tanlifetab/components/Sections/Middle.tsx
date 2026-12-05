'use client';

// --------------------------------- Imports --------------------------------
import { useState, useEffect } from "react"
import TabButtons from "@/components/Ui/TabButtons";
import Image from 'next/image';
import Link from "next/link";

// ---------------------------------- Icons ---------------------------------
import { BiUser } from "react-icons/bi";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import { FaInternetExplorer } from "react-icons/fa";

// ---------------------------------- Fonts ---------------------------------
import { VT323 } from "next/font/google";
import { Patrick_Hand, Pixelify_Sans, Silkscreen } from "next/font/google";

const vt323 = VT323({
    subsets: ["latin"],
    weight: "400",
});

const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: ["400", "700"],
});

const Patrick = Patrick_Hand({
    subsets: ["latin"],
    weight: "400",
});

const pixelify = Pixelify_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
});

export default function MiddleSection() {

    // --------------------------------- Sounds ---------------------------------
    const click = () => {
        const audio = new Audio("/audio/click.mp3");
        audio.play();
    };

    // ---------------------------------- State ---------------------------------
    const [text, setText] = useState('');
    const [type, setType] = useState('');
    const fullText = "Hello, little traveler!";
    const fullType = "Welcome to my little corner on the web. This is my space where I share intereting things about me.";

    // --------------------------------- Effect 1 ---------------------------------
    useEffect(() => {
        let index = 0
        const timer = setInterval(() => {
            setText(fullText.slice(0, index))
            index++
            if (index > fullText.length) clearInterval(timer)
        }, 50)
        return () => clearInterval(timer)
    }, [])

    // --------------------------------- Effect 2 ---------------------------------
    useEffect(() => {
        if (text !== fullText) return
        let index = 0
        const timer = setInterval(() => {
            setType(fullType.slice(0, index))
            index++
            if (index > fullType.length) {
                clearInterval(timer)
            }
        }, 50)
        return () => clearInterval(timer)
    }, [text])

    return (
        <div className="flex flex-col gap-3 w-full">

            {/* ---------------------------- MAIN SECTION CONTAINER ---------------------------- */}
            <section className="min-h-[30rem] bg-[#BFD9FF] overflow-hidden">

                {/* Tab Header */}
                <div className="w-[99%] h-6.25 bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border border-blue-400 rounded-xs justify-between">
                    <div className="flex flex-row gap-1.25">
                        <BiUser className="text-[#E2B84B]" />
                        <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Welcome.txt</h3>
                    </div>
                    <TabButtons />
                </div>

                {/* ---------- Tab Content ---------- */}
                <div className="bg-[#102A43] m-1 flex flex-col lg:flex-row min-h-[18rem]">

                    {/* Text */}
                    <div className="flex flex-col w-full lg:w-[55%] px-6">
                        <h3 className={`py-3 text-[#FFD76A] text-4xl flex flex-row font-bold uppercase ${vt323.className}`}>
                            <div className="star">✨</div>
                            Welcome to TanLifeTab
                            <div className="moonGlow">🌙</div>
                        </h3>

                        {/* Caveat */}
                        <div className={`py-2 text-[#E2B84B] flex flex-col text-[16px] w-full max-w-[25rem] ${pixelify.className}`}>
                            <p> {text} <span className="animate-pulse">|</span> </p>
                            <p>{type}</p>
                        </div>

                        {/* Greeting Text */}
                        <div className="flex flex-col w-full max-w-[18rem]">
                            <div className="flex flex-col gap-2 py-3">
                                <p className={`text-[#FFD76A] text-sm ${Patrick.className}`}> This site is best viewed with</p>

                                <div className="flex flex-row w-auto gap-2">
                                    <button
                                        onClick={click}
                                        className="h-10 bg-blue-500 flex items-center border-2 border-[#BFD9FF] rounded-xs gap-3 px-5">
                                        <FaInternetExplorer className="text-3xl text-[#E2B84B]" />
                                        <p className={`text-md ${vt323.className}`}> File Explorer+ </p>
                                    </button>
                                    <h3 className="mx-auto text-2xl moonGlow">✨</h3>
                                </div>
                            </div>
                            <p className={`text-[#FFD76A] text-[15px] ${Patrick.className}`}>Grab a drink, stay a while,
                                and enjoy your visit! 🥂
                            </p>
                        </div>
                    </div>


                    {/* Main Image */}
                    <div className="relative w-full lg:w-[45%] aspect-video mt-8 mr-5 border-blue-500 border-2 mb-5">
                        <Image
                            src="/Images/Catt-bg.png"
                            alt="Cat-on-window-Image"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    </div>
                </div>


                {/* ------------------------------- Second half ------------------------------ */}
                <div className="w-[99%] h-6.25 bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border border-blue-400 rounded-xs justify-between">
                    <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Site Navigation.net</h3>
                </div>

                {/* Tab Content */}
                <div className="flex flex-row flex-wrap justify-around gap-4 mt-1.25">

                    {/* Home Button */}
                    <Link href="/" className="flex flex-col text-center text-black text-sm cursor-pointer group">
                        <Image
                            src="/TanLifeTab_web_design-Home.png"
                            alt="Home"
                            width={50}
                            height={50}
                            className="group-hover:scale-110 transition-transform duration-200"
                        />
                        <h3>Scrapbook</h3>
                    </Link>

                    {/* Blog Button */}
                    <Link href="/blog" className="flex flex-col text-center text-black text-sm cursor-pointer group">
                        <Image
                            src="/Icons/TanLifeTab_web_design-Blog.png"
                            alt="Blog"
                            width={38}
                            height={38}
                            className="group-hover:scale-110 transition-transform duration-200"
                        />
                        <h3>Blog</h3>
                    </Link>

                    {/* Project Button */}
                    <Link href="/projects" className="flex flex-col text-center text-black text-sm cursor-pointer group">
                        <Image
                            src="/TanLifeTab_web_design-Project.png"
                            alt="Projects"
                            width={53}
                            height={53}
                            className="group-hover:scale-110 transition-transform duration-200"
                        />
                        <h3>Project</h3>
                    </Link>

                    {/* Guestbook Button */}
                    <Link href="/guestbook" className="flex flex-col text-center text-black text-sm cursor-pointer group">
                        <Image
                            src="/Icons/Guestbook-img.png"
                            alt="Guestbook"
                            width={73}
                            height={73}
                            className="group-hover:scale-110 transition-transform duration-200"
                        />
                        <h3>Guestbook</h3>
                    </Link>

                </div>
            </section>


            {/* ------------------------------- BOTTOM TABS SECTION ------------------------------ */}
            <section className="flex flex-col xl:flex-row gap-3">

                {/* ----------------------------- Blog Tab Container ----------------------------- */}
                <div className="md:h-43.5 lg:h-47 w-full xl:w-1/2 bg-[#BFD9FF]">
                    <div className="w-[98%] h-6.25 bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border border-blue-400 rounded-xs justify-between">
                        <div className="flex flex-row gap-1.25">
                            <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Latest Blog</h3>
                        </div>
                        <TabButtons />
                    </div>

                    <div className="flex flex-row gap-4">
                        <div className="flex flex-col text-center text-black text-sm pl-8">
                            <Image
                                src="/Icons/gba-img.png"
                                alt="GBA"
                                width={120}
                                height={130}
                            />
                        </div>
                        <div className={`flex flex-col pt-2 w-full max-w-[13rem] ${Patrick.className}`}>
                            <h3 className={`text-[20px] font-bold text-[#0c3479] ${vt323.className}`}>My Old GBA SP!</h3>
                            <p className="text-[12px] font-semibold text-[#010c1e] leading-5">
                                I finally got my GBA SP working after a long time. Its an AGS 101.
                                Ive been playing so many classic games non-stop.
                            </p>
                            <Link href="/blog/gba-sp" className="text-[#E2B84B] text-sm font-semibold flex flex-row items-center gap-1 underline"> <MdOutlineKeyboardDoubleArrowRight /> Learn More...</Link>
                        </div>
                    </div>
                </div>


                {/* --------------------------- Projects Tab Container --------------------------- */}
                <div className="md:h-43.5 lg:h-47 w-full xl:w-1/2 bg-[#BFD9FF] flex flex-col gap-3">
                    <div className="w-[98%] h-6.25 bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border border-blue-400 rounded-xs justify-between">
                        <div className="flex flex-row gap-1.25">
                            <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Projects</h3>
                        </div>
                        <TabButtons />
                    </div>

                    <div className="flex flex-row justify-around gap-3">
                        {/* Writing Container */}
                        <div className="relative group w-25 h-30 overflow-hidden rounded-sm bg-[#ffffff]
                        mt-2 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] cursor-pointer">
                            <Image src="/Images/WritingProj-Img.png" alt="Writing" fill className="transition-transform duration-300 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                                 flex flex-col justify-center items-center text-white text-[10px] text-center p-2">
                                <h3 className="font-bold mb-1">Writing</h3>
                                <p> A full package of all my writings. </p>
                            </div>
                        </div>

                        {/* Coding Container */}
                        <div className="relative group w-25 h-30 overflow-hidden rounded-sm bg-[#ffffff]
                            mt-2 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] cursor-pointer">
                            <Image src="/Images/CodingProj-Img.png" alt="Coding" fill className="transition-transform duration-300 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                                    flex flex-col justify-center items-center text-white text-[10px] text-center p-2">
                                <h3 className="font-bold mb-1">Coding</h3>
                                <p> Building multiple coding projects. </p>
                            </div>
                        </div>

                        {/* Hardware Container */}
                        <div className="relative group w-25 h-30 overflow-hidden rounded-sm bg-[#ffffff]
                        mt-2 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] cursor-pointer">
                            <Image src="/Images/hardwareProj-Img.png" alt="Hardware" fill className="transition-transform duration-300 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                                    flex flex-col justify-center items-center text-white text-[10px] text-center p-2">
                                <h3 className="font-bold mb-1">Hardware</h3>
                                <p> Building my very own tech devices. </p>
                            </div>
                        </div>
                    </div>
                </div>

            </section>
        </div>
    );
}