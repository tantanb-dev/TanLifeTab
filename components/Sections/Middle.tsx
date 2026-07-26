import { useState } from "react"
import TabHeader from "@/components/Ui/TabHeader";
import ProfileBox from "@/components/Ui/ProfileBox";
import TabButtons from "@/components/Ui/TabButtons";
import Image from 'next/image';
import { BiHeart, BiSolidHeart, BiUser, BiSolidSave } from "react-icons/bi";
import { VT323 } from "next/font/google";
import { Patrick_Hand, Pixelify_Sans, Silkscreen } from "next/font/google";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import Button from "@/components/Ui/Button";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";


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
    variable: "--font-pixelify",
    subsets: ["latin"],
    weight: ["400", "500", "700"],
});


export default function MiddleSection() {
    const click = () => {
        const audio = new Audio("/audio/click.mp3");
        audio.play();
    };

    return (
        <div className="flex flex-col gap-[12px]">
            {/* Middle Container */}
            <div className="h-[60vh] w-[900px] bg-[#BFD9FF] overflow-hidden">

                {/* Tab Header */}
                <div className="w-[99%] h-[25px] bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border-1 border-blue-400 rounded-[2px] justify-between">
                    <div className="flex flex-row gap-[5px]">
                        <BiUser className="text-[#E2B84B]" />
                        <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Welcome.txt</h3>
                    </div>
                    <TabButtons />
                </div>

                <div className="bg-[#102A43] m-1 flex flex-row h-[40vh]">

                    {/* Text */}
                    <div className="flex flex-col w-[70%] px-6">
                        <h3 className={`py-4 text-[#FFD76A] text-4xl flex flex-row font-bold uppercase ${vt323.className}`}> <div className="star">✨</div>
                            Welcome to TanLifeTab
                            <div className="moonGlow">
                                🌙
                            </div>
                        </h3>

                        <div className={`py-3 text-[#E2B84B] flex flex-col text-[18px] w-[400px] ${Patrick.className}`}>
                            <p> Hello, little traveller! </p>
                            <p> Welcome to my little corner on the web. This is my space where I share intereting things about me.
                            </p>
                        </div>

                        <div className="flex flex-col gap-2 w-[280px]">

                            <div className="flex flex-col gap-2 py-3">
                                <p className={`text-[#FFD76A] text-sm ${Patrick.className}`}> This site is best viewed with</p>

                                <div className="flex flex-row w-[600px] gap-2">

                                    <Button />
                                    <h3 className="mx-[30%] text-2xl moonGlow">✨</h3>
                                </div>
                            </div>

                            <p className={`text-[#FFD76A] text-[15px] ${Patrick.className}`}>Grab a drink, stay a while,
                                and enjoy your visit! 🥂
                            </p>
                        </div>
                    </div>


                    {/*Image*/}
                    <div className="relative w-[540px] h-[230px] mt-8 mr-5 border-blue-500 border-2">
                        <Image
                            src="/Catt-bg.png"
                            alt="Profile"
                            fill // Makes image fill the parent div
                            className="object-cover" // Ensures it covers the area without distortion
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    </div>
                </div>

                {/* Tab Header */}
                <div className="w-[99%] h-[25px] bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border-1 border-blue-400 rounded-[2px] justify-between">
                    <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Site Navigation.net</h3>
                </div>


                <div className="flex flex-row justify-around mt-[5px]">

                    <div className="flex flex-col text-center text-black text-sm">
                        <Image
                            src="/TanLifeTab_web_design-Home.png"
                            alt="Profile"
                            width={50}
                            height={50}
                            className="cursor-pointer"
                        />
                        <h3>Home</h3>
                    </div>

                    <div className="flex flex-col text-center text-black text-sm">
                        <Image
                            src="/TanLifeTab_web_design-Blog.png"
                            alt="Profile"
                            width={38}
                            height={38}
                        />
                        <h3>Blog</h3>
                    </div>

                    <div className="flex flex-col text-center text-black text-sm">
                        <Image
                            src="/TanLifeTab_web_design-Project.png"
                            alt="Profile"
                            width={53}
                            height={53}
                        />
                        <h3>Project</h3>
                    </div>

                    <div className="flex flex-col text-center text-black text-sm">
                        <Image
                            src="/Icons/Guestbook-img.png"
                            alt="Profile"
                            width={73}
                            height={73}
                        />
                        <h3>Guestbook</h3>
                    </div>

                </div>
            </div>



            {/* underneath Tabs */}
            <div className="flex flex-row justify-between">
                {/* Container */}
                <div className="h-[24vh] w-[425px] bg-[#BFD9FF]">
                    {/* Tab Header */}
                    <div className="w-[98%] h-[25px] bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border-1 border-blue-400 rounded-[2px] justify-between">
                        <div className="flex flex-row gap-[5px]">
                            <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Latest Blog</h3>
                        </div>
                        <TabButtons />
                    </div>

                    <div className="flex flex-row gap-4">

                        <div className="flex flex-col text-center text-black text-sm pl-8">
                            <Image
                                src="/Icons/gba-img.png"
                                alt="Profile"
                                width={120}
                                height={130}
                            />
                        </div>

                        <div className={`flex flex-col pt-2 w-[210px] ${Patrick.className}`}>
                            <h3 className={`text-[20px] font-bold text-[#0c3479] ${vt323.className}`}>My Old GBA SP!</h3>
                            <p className="text-[12px] font-semibold text-[#010c1e] leading-5">
                                I finally got my GBA SP working after a long time of just keeping it in draw.
                                It's an AGS 101.
                                I've been playing so many classic games non-stop.
                                More pics on my baby.
                            </p>
                            <Link href="/" className="text-[#E2B84B] text-sm font-semibold flex flex-row items-center gap-1 underline"> <MdOutlineKeyboardDoubleArrowRight /> Learn More...</Link>
                        </div>
                    </div>
                </div>


                <div className="flex flex-col items-center justify-evenly">
                    <h3 className="mx-[30%] text-2xl stars">✨</h3>
                    <h3 className="mx-[30%] text-2xl stars">✨</h3>
                    <h3 className="mx-[30%] text-2xl stars">✨</h3>
                </div>


                {/* Container */}
                <div className="h-[24vh] w-[425px] bg-[#BFD9FF]">
                    {/* Tab Header */}
                    <div className="w-[98%] h-[25px] bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border-1 border-blue-400 rounded-[2px] justify-between">
                        <div className="flex flex-row gap-[5px]">
                            <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Projects</h3>
                        </div>
                        <TabButtons />
                    </div>

                    <div className="flex flex-row justify-around gap-3">

                        {/* main Container */}
                        <div className="relative group w-[100px] h-[120px] 
                        overflow-hidden rounded-[4px] bg-[#ffffff] h-[120px] w-[100px] 
                        mt-2 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] cursor-pointer">

                            {/* Image */}
                            <Image
                                src="/Images/writingProj-Img.png"
                                alt="Writing Project"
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
                                <h3 className="font-bold mb-1">Writing</h3>

                                <p>
                                     A full package of all my writings.
                                </p>
                            </div>

                        </div>


                        {/* main Container */}
                        <div className="relative group w-[100px] h-[120px] 
                        overflow-hidden rounded-[4px] bg-[#ffffff] h-[120px] w-[100px] 
                        mt-2 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] cursor-pointer">

                            {/* Image */}
                            <Image
                                src="/Images/codingProj-Img.png"
                                alt="Coding Project"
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
                                <h3 className="font-bold mb-1">Coding</h3>

                                <p>
                                    Building multiple coding projects.
                                </p>
                            </div>

                        </div>


                        {/* main Container */}
                        <div className="relative group w-[100px] h-[120px] 
                        overflow-hidden rounded-[4px] bg-[#ffffff] h-[120px] w-[100px] 
                        mt-2 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] cursor-pointer">

                            {/* Image */}
                            <Image
                                src="/Images/hardwareProj-Img.png"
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
        </div>

    );
}