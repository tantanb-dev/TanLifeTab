'use client'

{/* --------------------------------- Imports -------------------------------- */ }
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { VT323, Silkscreen } from "next/font/google";
import { pixeloid } from "@/lib/fonts";
import { FaBookOpenReader } from "react-icons/fa6";
import '@hackernoon/pixel-icon-library/fonts/iconfont.css';

{/* ---------------------------------- Fonts --------------------------------- */ }
const vt323 = VT323({
    subsets: ["latin"],
    weight: "400",
});

const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: "400",
});


export default function ProjectsSection() {

    {/* --------------------------------- Sounds --------------------------------- */ }
    // Reference to the click sound.
    const clickSound = useRef<HTMLAudioElement>(null);

    // Plays the standard mouse click sound.
    const playClick = () => {
        if (!clickSound.current) return;
        clickSound.current.currentTime = 0;
        clickSound.current.play();
    };

    {/* -------------------------------- Handlers -------------------------------- */ }
    // Triggers the click sound.
    const handleClick = () => {
        playClick();
    };


    return (
        <>

            {/* ----------------------------- PROJECTS SECTION ----------------------------- */}
            <section id="Projects"
                className="w-full h-auto bg-[url('/Images/bg-img.png')] border-b-3 border-dashed border-blue-500 hidden md:block">

                <div className="flex flex-col gap-20 py-[5%] px-[8%]">

                    {/* --------------------------------- Header --------------------------------- */}
                    <div className="flex flex-col gap-2 border-b-2 border-blue-300 w-full">

                        <div className="flex flex-row gap-2 items-center">
                            <i className="hn hn-folder-open-solid text-4xl text-amber-400 [-webkit-text-stroke:1px_black]"></i>

                            <h3 className={`text-amber-400 text-5xl font-bold uppercase [-webkit-text-stroke:2px_black] ${silkscreen.className}`}>
                                Projects
                            </h3>
                        </div>
                        <p className={`mx-8 text-[#08023a] text-lg tracking-[0.2em] word-[0.5em] ${vt323.className}`}> Things I am writing, building and tinkering with. </p>
                    </div>
                    {/* ------------------------------------ End ----------------------------------- */}




                    {/* ----------------------------- PAGE CONTAINERS ---------------------------- */}
                    <div className="flex flex-col items-center gap-20">

                        {/* Grid of 3 project cards */}
                        <div className="grid grid-cols-3 gap-20 justify-items-center w-full">

                            {/* --------------------------- WRITING PROJECT -------------------------- */}
                            <div className="relative group w-80 h-75 overflow-hidden rounded-xl bg-amber-200/60 border-2 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-black flex flex-col gap-3 cursor-pointer">

                                {/* Heading */}
                                <div className="flex flex-row justify-between items-center px-2 h-13 border-b border-amber-300">
                                    <h4 className={`font-semibold text-2xl text-amber-400 flex items-center gap-2 ${vt323.className}`}>
                                        <FaBookOpenReader className="text-lg text-yellow-600" /> Writing </h4>
                                    <div className={`border-2 flex flex-col items-center justify-center h-10 px-3 pt-1 border-amber-400 rounded-sm text-[#040229] leading-2 ${vt323.className}`}>
                                        <p>6</p>
                                        <p className="text-sm">Projects</p>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex flex-col gap-4 items-center">

                                    {/* Image + List */}
                                    <div className="flex flex-row gap-8 items-center">
                                        <Image
                                            src="/Images/writingProj-Img.png"
                                            alt="Writing Project"
                                            height={180}
                                            width={170}
                                            className="transition-transform duration-300 hover:scale-105 -mt-2 -ml-2"
                                        />

                                        {/* Projects List */}
                                        <ul className={`flex flex-col justify-around h-35 text-[#040229] text-[10px] font-bold list-disc 
                                            [&>li::marker]:text-[#E2B84B] [&>li::marker]:text-lg [&>li::marker]:font-normal ${pixeloid.className}`}>
                                            <li>
                                                Her Sun & His Moon
                                                <br />
                                                <p className="text-[10px] font-normal">Poetry-Novella</p>
                                            </li>
                                            <li>
                                                <br />
                                                <p className="text-[10px] font-normal"> Romance-Novel </p>
                                            </li>
                                            <li>
                                                <br />
                                                <p className="text-[10px] font-normal">Horror-Novella</p>
                                            </li>
                                        </ul>
                                    </div>

                                    {/* Button */}
                                    <Link href="" onClick={handleClick}
                                        className={`w-45 py-1 bg-amber-100/90 border-2 border-amber-300 rounded-sm transition-transform duration-300 hover:scale-105
                                    shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)] shadow-[#2c2c2c]/70 ${vt323.className}`}>
                                        <p className="w-full text-sm text-amber-800 font-semibold flex gap-2 items-center justify-center">
                                            View Projects
                                            <i className="hn hn-arrow-right"></i>
                                        </p>
                                    </Link>

                                </div>
                            </div>
                            {/* ------------------------------------ End ----------------------------------- */}




                            {/* --------------------------- CODING PROJECT -------------------------- */}
                            <div className="relative group w-80 h-75 overflow-hidden rounded-xl bg-blue-200/70 border-2 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-black flex flex-col gap-3 cursor-pointer">

                                {/* Heading */}
                                <div className="flex flex-row justify-between items-center px-2 h-13 border-b border-blue-400">
                                    <h4 className={`font-semibold text-2xl text-blue-500 flex items-center gap-2 ${vt323.className}`}>
                                        <i className="hn hn-laptop-code-solid text-xl text-blue-600 [-webkit-text-stroke:0.5px_black]"></i> Software</h4>
                                    <div className={`border-2 flex flex-col items-center justify-center h-10 px-3 pt-1 border-blue-500 rounded-sm text-[#040229] leading-2 ${vt323.className}`}>
                                        <p>3</p>
                                        <p className="text-sm">Projects</p>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex flex-col gap-4 items-center">

                                    {/* Image + List */}
                                    <div className="flex flex-row gap-7 items-center">
                                        <Image
                                            src="/Images/codingProj-Img.png"
                                            alt="Writing Project"
                                            height={180}
                                            width={170}
                                            className="transition-transform duration-300 hover:scale-105 -mt-2 -ml-7"
                                        />

                                        {/* Projects List */}
                                        <ul className={`flex flex-col justify-around h-35 text-[#040229] text-[10px] font-bold list-disc
                                            [&>li::marker]:text-[#4b55e2] [&>li::marker]:text-lg [&>li::marker]:font-normal ${pixeloid.className}`}>
                                            <li>
                                                TanLifeTab
                                                <br />
                                                <p className="text-[10px] font-normal">Web-Portfolio</p>
                                            </li>
                                            <li>
                                                Stylus
                                                <br />
                                                <p className="text-[10px] font-normal"> Web-App </p>
                                            </li>
                                            <li>
                                                AppSense
                                                <br />
                                                <p className="text-[10px] font-normal">Mobile App</p>
                                            </li>
                                        </ul>
                                    </div>

                                    {/* Button */}
                                    <Link href="" onClick={handleClick}
                                        className={`w-45 py-1 bg-blue-100/90 border-2 border-blue-300 rounded-sm transition-transform duration-300 hover:scale-105
                                    shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)] shadow-[#2c2c2c]/70 ${vt323.className}`}>
                                        <p className="w-full text-sm text-blue-800 font-semibold flex gap-2 items-center justify-center">
                                            View Projects
                                            <i className="hn hn-arrow-right"></i>
                                        </p>
                                    </Link>

                                </div>
                            </div>
                            {/* ------------------------------------ End ----------------------------------- */}




                            {/* --------------------------- HARDWARE PROJECT -------------------------- */}
                            <div className="relative group w-80 h-75 overflow-hidden rounded-xl bg-green-200/70 border-2 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-black flex flex-col gap-3 cursor-pointer">

                                {/* Heading */}
                                <div className="flex flex-row justify-between items-center px-2 h-13 border-b border-green-400">
                                    <h4 className={`font-semibold text-2xl text-green-500 flex items-center gap-2 ${vt323.className}`}>
                                        <i className="hn hn-technology text-lg text-green-600 [-webkit-text-stroke:1px_black]"></i> Hardware</h4>
                                    <div className={`border-2 flex flex-col items-center justify-center h-10 px-3 pt-1 border-green-500 rounded-sm text-[#040229] leading-2 ${vt323.className}`}>
                                        <p>3</p>
                                        <p className="text-sm">Projects</p>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex flex-col gap-4 items-center">

                                    {/* Image + List */}
                                    <div className="flex flex-row gap-7 items-center">
                                        <Image
                                            src="/Images/hardwareProj-Img.png"
                                            alt="Writing Project"
                                            height={190}
                                            width={180}
                                            className="transition-transform duration-300 hover:scale-105 -mt-2 -ml-7"
                                        />

                                        {/* Projects List */}
                                        <ul className={`flex flex-col justify-around h-35 text-[#040229] text-[10px] font-bold list-disc
                                             [&>li::marker]:text-[#55e24b] [&>li::marker]:text-lg [&>li::marker]:font-normal ${pixeloid.className}`}>
                                            <li>
                                                Cyberdeck
                                                <br />
                                                <p className="text-[10px] font-normal">DIY</p>
                                            </li>
                                            <li>
                                                Watch
                                                <br />
                                                <p className="text-[10px] font-normal"> E-ink Display </p>
                                            </li>
                                            <li>
                                                Tamogatchi
                                                <br />
                                                <p className="text-[10px] font-normal"> DIY </p>
                                            </li>
                                        </ul>
                                    </div>

                                    {/* Button */}
                                    <Link href="" onClick={handleClick}
                                        className={`w-45 py-1 bg-green-100/90 border-2 border-green-300 rounded-sm transition-transform duration-300 hover:scale-105
                                    shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)] shadow-[#2c2c2c]/70 ${vt323.className}`}>
                                        <p className="w-full text-sm text-green-800 font-semibold flex gap-2 items-center justify-center">
                                            View Projects
                                            <i className="hn hn-arrow-right"></i>
                                        </p>
                                    </Link>

                                </div>
                            </div>
                            {/* ------------------------------------ End ----------------------------------- */}

                        </div>



                        {/* ----------------------------- BLOG PROJECT ----------------------------- */}
                        <div className="w-300 h-60 overflow-hidden rounded-xl bg-blue-200/70 border-2 border-blue-400 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-blue-500 flex flex-col cursor-pointer">

                            {/* Heading */}
                            <div className="flex flex-row justify-between items-center px-2 h-13">
                                <h4 className={`font-semibold text-md flex items-center gap-2 px-2 text-blue-600 ${pixeloid.className}`}>
                                    <i className="hn hn-star-solid text-lg text-blue-600 [-webkit-text-stroke:1px_black]"></i> Featured Blog</h4>
                            </div>

                            {/* Content */}
                            <div className="flex flex-row gap-7 items-center">
                                <Image
                                    src="/Images/desk-image.png"
                                    alt="Writing Project"
                                    height={100}
                                    width={180}
                                    className="transition-transform duration-300 hover:scale-105 bg-blue-800 w-100 h-40 rounded-lg mx-4"
                                />

                                {/* Right side */}
                                <div className="flex flex-row">
                                    <div className={`flex flex-col gap-3 text-[#2712c3] ${vt323.className}`}>
                                        <h3 className="font-bold text-xl flex gap-2 items-center">TanLifeTab
                                            <button className="text-sm rounded-2xl bg-blue-400/70 py-1 px-2">Web-app</button>
                                        </h3>
                                        <p className="tracking-widest word-[0.3em]">A retro-inspired personal website and OS-like experience.
                                            <br />
                                            Built with Next.js, Tailwind css and lots of 🫩 .
                                        </p>
                                        <button className="flex flex-row gap-3 mt-2">
                                            <p className="bg-blue-100/70 px-2 border-2 border-blue-300 rounded-sm">Next.js</p>
                                            <p className="bg-blue-100/70 px-2 border-2 border-blue-300 rounded-sm">Tailwind</p>
                                            <p className="bg-blue-100/70 px-2 border-2 border-blue-300 rounded-sm">Typescript</p>
                                        </button>
                                    </div>
                                </div>

                                {/* Button */}
                                <Link href="" onClick={handleClick}
                                    className={`text-lg w-48 mt-15 ml-8 py-2 bg-blue-700 border-2 border-blue-800 rounded-sm transition-transform duration-300 hover:scale-105
                                    shadow-[3px_3px_0px_0px_rgba(0,0,0,0.1)] shadow-blue-300 ${vt323.className}`}>
                                    <p className="w-full text-sm text-white font-semibold flex gap-2 items-center justify-center">
                                        View Blogs
                                        <i className="hn hn-arrow-right"></i>
                                    </p>
                                </Link>

                            </div>
                        </div>
                        {/* ------------------------------------ End ----------------------------------- */}

                    </div>
                    {/* ------------------------------------ End ----------------------------------- */}

                </div>

                {/* Sound Effect */}
                <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
            </section>
            {/* ------------------------------------ End ----------------------------------- */}

        </>
    );
}