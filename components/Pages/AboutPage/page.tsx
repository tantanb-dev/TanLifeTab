'use client'

import { useState, useRef } from "react"
import Image from "next/image";
import Link from "next/link"
import { VT323 } from "next/font/google";
import { Patrick_Hand, Pixelify_Sans, Silkscreen } from "next/font/google";
import Navbar1 from "@/components/Layout/navbar1";
import TabButtons from "@/components/Ui/TabButtons";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import Home from "@/components/Pages/HomePage/page";
import { ImGift } from "react-icons/im";


const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: "400",
});

const vt323 = VT323({
    subsets: ["latin"],
    weight: "400",
});

const Patrick = Patrick_Hand({
    subsets: ["latin"],
    weight: "400",
});

export default function AboutSection() {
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
        <>
            <section id="About" className="w-full h-screen bg-[url('/Images/bg-img.png')] border-b-3 border-dashed border-blue-500 hidden md:block">
                <div className="flex flex-row gap-[120px] py-[5%] px-[8%]">

                    {/* Left Section */}
                    <div className="flex flex-col">

                        {/*Header */}
                        <div className="flex flex-row gap-2 items-center">
                            <Image
                                src="Icons/huggingface.svg"
                                alt="hugging face"
                                width={45}
                                height={45}
                                className="bg-[#E2B84B] rounded-full mx-[2%]"
                            />

                            <h3 className={`text-amber-700 text-5xl font-bold uppercase ${silkscreen.className}`}>About Me</h3>
                        </div>

                        <div className="h-[45vh] w-[350px] border-[#041f4b] border-2 rounded-[4px] flex flex-col my-[18%] shadow-[4px_4px_4px_4px_rgba(0,0,0,1)] shadow-[#5495f1]">
                            {/* Tab Header */}
                            <div className="inline-block border-1 w-auto border-[#E2B84B] rounded-[2px]">
                                <div className="w-[100%] h-[30px] bg-[#fbc43a] flex flex-row items-center text-black border-2 border-[#f8e0a4] border-b-0 border-r-0 rounded-[2px] bg-[#E2B84B] justify-between p-2">
                                    <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Me.img</h3>
                                    <TabButtons />
                                </div>
                            </div>

                            <div className="h-[350px] bg-[#102A43] border-3 border-t-0 rounded-[2px] border-blue-400 overflow-hidden relative mx-1 mb-1">
                                <Image
                                    src="/tanlifetab-profile.png"
                                    alt="Profile"
                                    fill
                                    // Optimized: Tells browser this image is always roughly 240px
                                    sizes="240px"
                                />
                            </div>
                        </div>
                    </div>


                    {/* Middle Section/Text */}
                    <div className={`my-[10%] leading-relax text-[#092142] text-lg ml-[-10vh] h-[45vh] w-[550px] ${vt323.className}`}>
                        <p>Heyo! I'm <span> TanTan  B. </span> <br />
                            I'm a writer, developer, and a retro tech lover.
                            I'm a sucker for technology.
                            This is where I share my projects, <br />
                            thoughts and random stuff I find cool.
                            <br />
                            Here you'll learn alot about me and my interests:
                            Tech,
                            Writing,
                            Reading
                            Programming...
                            ( Or any new hobby.)
                            <br />
                            I'm not exactly an interesting person and I'm weird sometimes
                            and that weirdness is part of me and a part I love and so does everyone
                            I know apparently. Lol :D
                        </p>

                        <br />

                        <button className="inline-block border-2 w-auto border-[#684b02] rounded-[3px] bg-blue-400">
                            <Link onClick={handleClick} href="/" className="h-[30px] px-5 text-[#8f6806] text-sm font-semibold flex flex-row items-center gap-1 border-2 border-[#f8e0a4] border-b-0 border-r-0 bg-[#E2B84B]"> <MdOutlineKeyboardDoubleArrowRight /> Read More </Link>
                        </button>
                        <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
                    </div>


                    {/* Right Section */}
                    <div className="h-[30vh] w-[380px] border-[#041f4b] border-2 rounded-[4px] flex flex-col flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1]">

                        {/* Tab Header */}
                        <div className="inline-block border-1 w-auto border-[#E2B84B] rounded-[2px]">
                            <div className="h-[30px] bg-[#fbc43a] flex flex-row items-center text-black border-2 border-[#f8e0a4] border-b-0 border-r-0 rounded-[2px] bg-[#E2B84B] justify-between p-2">
                                <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Status.txt</h3>
                                <TabButtons />
                            </div>
                        </div>

                        <div className="flex flex-col gap-[3%]">

                            <div className="flex flex-wrap gap-5 px-[5px] py-2">
                                <div className={`flex flex-col text-[#041635] text-[17px] px-2 gap-3 ${Patrick.className}`}>
                                    <span className="font-semibold">Mood :</span>
                                    <span className="font-semibold">Curently :</span>
                                    <span className="font-semibold">Listening  :</span>
                                    <span className="font-semibold">Fuel    :</span>
                                </div>

                                <div className={`flex flex-col text-[#041635] text-[17px] px-2 gap-3 ${Patrick.className}`}>
                                    <span className="font-semibold">Happy 😁</span>
                                    <span className="font-semibold">Coding 🖥️</span>
                                    <span className="font-semibold">Night Drive 🎵</span>
                                    <span className="font-semibold">Water 🥛</span>

                                </div>
                            </div>
                            <Image
                                src="/Images/connector-img.png"
                                alt="connect"
                                width={300}
                                height={400}
                            />
                        </div>

                    </div>

                </div>
            </section>

        </>
    );
}