'use client'
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Silkscreen, Pixelify_Sans } from "next/font/google";
import { ImWindows } from "react-icons/im";
import { TbMarquee } from "react-icons/tb";

const pixelify = Pixelify_Sans({
    variable: "--font-pixelify",
    subsets: ["latin"],
    weight: ["400", "500", "700"],
});

const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: "400",
});

const startButton = [
    {
        icon: <ImWindows />,
        text: "Start",
    }
]

const welcomeButton = [
    {
        icon: <ImWindows />,
        text: "Welcome.txt",
    }
]

const blogButton = [
    {
        icon: "",
        text: "Latest Blog",
    }
]





export default function Footer() {
    return (
        <div className="flex flex-col gap-2">
            <div className="w-full h-[25px] bg-[#BFD9FF] flex flex-row justify-evenly text-center bottom-8 fixed">

                <div className={`flex flex-row gap-30 text-sm text-[#0b60d7] ${pixelify.className}`}>
                    <span>😺 @2026 TanLifeTab</span>
                    <span> All rights reserved</span>
                    <span>💛 Made with Next.js and Pixel love</span>
                    <span>⭐ Best Viewed at 1024::768</span>
                    <span>🖥️ Thanks for visiting</span>
                </div>

            </div>

            <div className="w-full h-[35px] bg-[#80b1fa] flex flex-row justify-evenly items-center border-t-2 border-[#0F3C78] w-auto fixed bottom-0">

                <div className="border-2 border-[#BFD9FF] border-b-0 border-l-0 border-r-0 cursor-pointer w-full">



                    <div className="flex flex-row justify-around items-center text-sm text-[#0b60d7]">

                        {/* Loop through every writing project */}
                        {startButton.map((startButton, index) => (

                            <span key={index}
                                className="bg-[#80b1fa] border-2 border-black/70 mb-[2px]">

                                <button className="border-r-2 border-l-0 border-t-2 border-b-0 border-[#c1d9fe] h-[22px] w-[95px] flex flex-row gap-2 pl-2 items-center text-lg text-blue-500">

                                    {startButton.icon}

                                    <p className={`flex flex-row text-[14px] text-white ${silkscreen.className}`}>

                                        {startButton.text}

                                    </p>

                                </button>

                            </span>
                        ))}


                        {/*Second button */}
                        {welcomeButton.map((welcomeButton, index) => (

                            <span key={index}
                                className="bg-[#80b1fa] border-2 border-black/70 mb-[2px]">

                                <button className="border-r-2 border-l-0 border-t-2 border-b-0 border-[#c1d9fe] h-[22px] w-[95px] flex flex-row gap-2 pl-2 items-center text-lg text-blue-500">

                                    {welcomeButton.icon}

                                    <p className={`flex flex-row text-[14px] text-white ${silkscreen.className}`}>

                                        {welcomeButton.text}

                                    </p>

                                </button>

                            </span>
                        ))}


                           {/*Third button */}
                        {welcomeButton.map((welcomeButton, index) => (

                            <span key={index}
                                className="bg-[#80b1fa] border-2 border-black/70 mb-[2px]">

                                <button className="border-r-2 border-l-0 border-t-2 border-b-0 border-[#c1d9fe] h-[22px] w-[95px] flex flex-row gap-2 pl-2 items-center text-lg text-blue-500">

                                    {welcomeButton.icon}

                                    <p className={`flex flex-row text-[14px] text-white ${silkscreen.className}`}>

                                        {welcomeButton.text}

                                    </p>

                                </button>

                            </span>
                        ))}




                        <Image
                            src="/Images/peachheartdrop.gif"
                            alt="peachheartdrop"
                            width={40}
                            height={40}
                        />


                        <Image
                            src="/Images/peachjumpongoma.gif"
                            alt="peachjumpongoma"
                            width={35}
                            height={35}
                            className="mb-[10px]"
                        />

                    </div>



                </div>
            </div>

        </div>

    );
}