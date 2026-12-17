'use client'

{/* --------------------------------- Imports -------------------------------- */ }
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import TabButtons from "@/components/Ui/TabButtons";


{/* ---------------------------------- Icons --------------------------------- */ }
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";

    {/* ---------------------------------- Fonts --------------------------------- */}
import { VT323, Patrick_Hand, Silkscreen, Pixelify_Sans } from "next/font/google";
{/* ---------------------------------- Fonts --------------------------------- */ }
const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: "400",
});

const vt323 = VT323({
    subsets: ["latin"],
    weight: "400",
});

const pixelify = Pixelify_Sans({
    variable: "--font-pixelify",
    subsets: ["latin"],
    weight: ["500", "700"],
});

const Patrick = Patrick_Hand({
    subsets: ["latin"],
    weight: "400",
});


export default function AboutSection() {

    {/* --------------------------------- Sounds --------------------------------- */ }
    // Reference to the click sound.
    const clickSound = useRef<HTMLAudioElement>(null);

    // Plays the standard mouse click sound.
    const playClick = () => {
        if (!clickSound.current) return;

        // Start from the beginning every click
        clickSound.current.currentTime = 0;

        // Play the sound
        clickSound.current.play();
    };

    {/* -------------------------------- Handlers -------------------------------- */ }
    // Triggers the click sound.
    const handleClick = () => {
        playClick();
    };


    return (
        <>
                {/* ============================== ABOUT SECTION  ============================= */}
           <section id="About" className="w-full h-screen bg-[url('/Images/bg-img.png')] border-b-3 border-dashed border-blue-500 overflow-hidden hidden md:block">

                {/* Header */}
                <div className="felx flex-col pt-15 mx-[8%] border-b-2 border-blue-300 w-[82vw]">
                    <div className="flex flex-row gap-2 items-center">
                        <Image
                            src="Icons/huggingface.svg"
                            alt="hugging face"
                            width={45}
                            height={45}
                            className="bg-[#E2B84B] rounded-full mx-[2%]"
                        />

                        <h3 className={`text-amber-700 text-5xl font-bold uppercase [-webkit-text-stroke:2px_black] ${silkscreen.className}`}>About Me</h3>
                    </div>
                    <p className={`mx-8 mt-2 text-[#08023a] text-lg tracking-[0.2em] word-[0.5em] ${vt323.className}`}> Things I am writing, building and tinkering with. </p>
                </div>



                {/* Content Row */}
                <div className="flex flex-row gap-10 py-[10%] pl-[8%]">

                    {/* --------------------------- Left Section --------------------------- */}
                    {/* Me.img Window */}
                    <div className="h-[45vh] w-87.5 border-[#041f4b] border-2 rounded-sm flex flex-col shadow-[4px_4px_4px_4px_rgba(0,0,0,1)] shadow-[#5495f1]">

                        {/* Tab Header */}
                        <div className="inline-block border w-auto border-[#E2B84B] rounded-xs">
                            <div className="w-full h-7.5 bg-[#fbc43a] flex flex-row items-center text-black border-2 border-[#f8e0a4] border-b-0 border-r-0 rounded-xs justify-between p-2">
                                <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Me.img</h3>
                                <TabButtons />
                            </div>
                        </div>

                        {/* Profile Image */}
                        <div className="h-87.5 bg-[#102A43] border-3 border-t-0 rounded-xs border-blue-400 overflow-hidden relative mx-1 mb-1">
                            <Image
                                src="/Images/tanlifetab-profile.png"
                                alt="Profile"
                                fill
                                sizes="240px"
                            />
                        </div>
                    </div>
                    {/* ------------------------------------ End ----------------------------------- */}



                    {/* -------------------------- Middle Section/Text -------------------------- */}
                    {/* About Text */}
                    <div className={`text-sm h-[45vh] w-135 mt-5 ${pixelify.className}`}>

                        <h3 className=" text-lg font-bold text-[#092142]">Heyo! Im <span className="text-blue-600"> TanTan  B. </span> </h3>

                        <p className="text-[#092142] leading-7 mt-3"> Im a writer, developer, and a retro tech lover. <br />
                            Im a sucker for technology.
                            This is where I share my projects, 
                            thoughts and random stuff I find cool.
                            <br />
                            Here youll learn alot about me and my interests:
                            Tech,
                            Writing,
                            Reading
                            Programming...
                        </p>


                        {/* Read More Button */}
                        <button className="h-7.5 w-40 mt-10 inline-block border-2 border-[#684b02] rounded-sm bg-[#E2B84B] hover:bg-[#f7b91d]">
                            <Link
                                onClick={handleClick}
                                href="/"
                                className={`h-full w-full text-[#8f6806] text-sm font-semibold flex flex-row items-center justify-center gap-1 rounded-sm border-2 border-[#f8e0a4] 
                                    border-b-0 border-r-0 ${silkscreen.className}`}
                            >
                                <MdOutlineKeyboardDoubleArrowRight /> Read More
                            </Link>
                        </button>
                    </div>
                    {/* ------------------------------------ End ----------------------------------- */}




                    {/* --------------------------- Right Section --------------------------- */}
                    {/* Status.txt Window */}
                    <div className="h-65 w-80 mt-[-8%] border-[#041f4b] border-2 rounded-sm flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1]">

                        {/* Tab Header */}
                        <div className="inline-block border w-auto border-[#E2B84B] rounded-xs">
                            <div className="h-7.5 bg-[#fbc43a] flex flex-row items-center text-black border-2 border-[#f8e0a4] border-b-0 border-r-0 rounded-xs justify-between p-2">
                                <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Status.txt</h3>
                                <TabButtons />
                            </div>
                        </div>

                        {/* Status Content */}
                        <div className="flex flex-col gap-[3%]">

                            {/* Mood/Current info */}
                            <div className="flex flex-wrap gap-5 px-1.25 py-2 h-56 overflow-y-auto scrollbar-thin scrollbar-track-none scrollbar-thumb-blue-500">
                                <div className={`flex flex-col text-[#041635] text-[17px] px-2 gap-3 ${vt323.className}`}>
                                    <span className="font-semibold">Mood :</span>
                                    <span className="font-semibold">Curently :</span>
                                    <span className="font-semibold">Listening  :</span>
                                    <span className="font-semibold">Fuel    :</span>
                                    <span className="font-semibold">Fuel    :</span>
                                    <span className="font-semibold">Fuel    :</span>
                                    <span className="font-semibold">Fuel    :</span>
                                </div>

                                <div className={`flex flex-col text-[#041635] text-[17px] px-2 gap-3 ${vt323.className}`}>
                                    <span className="font-semibold">Happy 😁</span>
                                    <span className="font-semibold">Coding 🖥️</span>
                                    <span className="font-semibold">Night Drive 🎵</span>
                                    <span className="font-semibold">Water 🥛</span>
                                    <span className="font-semibold">Water 🥛</span>
                                    <span className="font-semibold">Water 🥛</span>
                                </div>
                            </div>

                            {/* Connector Image */}
                            <Image
                                src="/Images/radio.png"
                                alt="connect"
                                width={100}
                                height={100}
                                className="ml-50"
                            />
                        </div>
                    </div>
                    {/* ------------------------------------ End ----------------------------------- */}

                </div>
            </section>

            {/* Click Sound Effect */}
            <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />

        </>
    );
}