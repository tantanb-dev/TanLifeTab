'use client'

{/* --------------------------------- Imports -------------------------------- */}
import { useState, useEffect, useRef } from "react";
import TabButtons from "@/components/Ui/TabButtons";
import Image from 'next/image';
import Link from "next/link";
import { Patrick_Hand, Pixelify_Sans, Silkscreen } from "next/font/google";

{/* ---------------------------------- Icons --------------------------------- */}
import { BiSolidHeart } from "react-icons/bi";
import { IoFish } from "react-icons/io5";

{/* ---------------------------------- Fonts --------------------------------- */}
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
    weight: ["500", "700"],
});


export default function RightSection() {

    {/* ---------------------------------- State --------------------------------- */}
    // Stores the Hunger value (percentage of the bar).
    const [hunger, setHunger] = useState(80);

    // Stores the Content value (percentage of the bar).
    const [content, setContent] = useState(80);

    // Stores the Energy value (percentage of the bar).
    const [energy, setEnergy] = useState(80);

    {/* -------------------------------- Handlers -------------------------------- */}
    // Runs when the fish icon is clicked.
    const feedPet = () => {

        // Increase Hunger by 10%
        // Math.min stops it from going above 100
        setHunger((prev) => Math.min(prev + 10, 100));
    };

    // Runs when the pet icon is clicked.
    const petCat = () => {

        // Increase Content by 10%
        // Stops at 100%
        setContent((prev) => Math.min(prev + 10, 100));
    };

    // Runs when the bed icon is clicked.
    const sleepPet = () => {

        // Increase Energy by 10%
        // Stops at 100%
        setEnergy((prev) => Math.min(prev + 10, 100));
    };



    {/* --------------------------------- Effects -------------------------------- */}
    // Every 29 seconds decrease Hunger by 10.
    useEffect(() => {
        const interval = setInterval(() => {
            setHunger((prev) => Math.max(prev - 10, 0));
        }, 29 * 1000);

        return () => clearInterval(interval);
    }, []);

    // Every 22 seconds decrease Energy by 10.
    useEffect(() => {
        const interval = setInterval(() => {
            setEnergy((prev) => Math.max(prev - 10, 0));
        }, 22 * 1000);

        return () => clearInterval(interval);
    }, []);

    // Every 15 seconds decrease Content by 10.
    useEffect(() => {
        const interval = setInterval(() => {
            setContent((prev) => Math.max(prev - 10, 0));
        }, 15 * 1000);

        return () => clearInterval(interval);
    }, []);



    {/* --------------------------------- Sounds --------------------------------- */}
    // Reference to the cat meow sound.
    const clickSound = useRef<HTMLAudioElement>(null);

    // Plays the cat meow sound effect.
    const playClick = () => {
        if (!clickSound.current) return;

        // Start from the beginning every click
        clickSound.current.currentTime = 0;

        // Play the sound
        clickSound.current.play();
    };

    // Reference to the button click sound.
    const clickEffects = useRef<HTMLAudioElement>(null);

    // Plays the standard mouse click sound.
    const runClick = () => {
        if (!clickEffects.current) return;

        // Start from the beginning every click
        clickEffects.current.currentTime = 0;

        // Play the sound
        clickEffects.current.play();
    };

    {/* ------------------------------ Click Actions ----------------------------- */}
    // Triggered when the pet image is clicked.
    const handleClick = () => {
        playClick();
    };

    // Triggered when the feed button is clicked.
    const handleFeed = () => {
        runClick();
        feedPet();
    };

    // Triggered when the sleep button is clicked.
    const handleSleep = () => {
        runClick();
        sleepPet();
    };

    // Triggered when the pet button is clicked.
    const handlePet = () => {
        runClick();
        petCat();
    };


    return (
        <div className="flex flex-col gap-3 w-full xl:w-62.5">

            {/* ------------------------------- LINKS CONTAINER ---------------------------- */}
            {/* Links.exe Window */}
            <section className="min-h-70 bg-[#BFD9FF] flex flex-col">

                {/* Tab Header */}
                <div className="w-[97%] h-6.25 bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border border-blue-400 rounded-xs justify-between">
                    <h3 className={`text-white font-semibold text-[10px] ${silkscreen.className}`}>Links.exe</h3>
                    <TabButtons />
                </div>

                {/* Cool Links Label */}
                <div className="flex flex-row text-blue-500 items-center text-[12px] px-2.5 py-1.25">
                    <BiSolidHeart className="text-blue-300" />
                    <BiSolidHeart className="text-blue-300" />
                    <p>Cool Links</p>
                    <BiSolidHeart className="text-blue-300" />
                    <BiSolidHeart className="text-blue-300" />
                </div>

                {/* Links */}
                <div className={`flex flex-col text-[#4D7FC7] text-[14px] gap-1 px-3.75 py-1.25 min-h-40 max-h-40 w-auto mx-1.25 overflow-y-auto 
                    scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-none cursor-pointer underline ${Patrick.className}`}>
                    <Link href='https://neocities.org/'>Neocities</Link>
                    <Link href='https://geocities.restorativland.org/'>Geocities</Link>
                    <Link href='https://pixeliconlibrary.com/'>PixelIcon Library</Link>
                    <Link href='https://react-icons.github.io/react-icons/'>React Icons</Link>
                    <Link href='https://moewalls.com/'>Moe Walls</Link>
                    <Link href='https://pixabay.com/'>Pixabay</Link>
                    <Link href='https://emoji.gg/'>emoji.gg</Link>
                    <Link href='https://app.joypixels.com/'>JoyPixels</Link>
                    <Link href='https://itch.io/'>itch.io</Link>
                    <Link href='/'>Neocities</Link>
                </div>
            </section>
            {/* ------------------------------------ End ----------------------------------- */}           


            {/* ------------------------------- PET CONTAINER ------------------------------ */}
            {/* Pet.exe Window */}
            <section className="min-h-53.75 bg-[#BFD9FF]">

                {/* Tab Header */}
                <div className="w-[97%] h-6.25 bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border border-blue-400 rounded-xs justify-between">
                    <h3 className={`text-white font-semibold text-[10px] ${silkscreen.className}`}>Pet.exe</h3>
                    <TabButtons />
                </div>

                {/* Pet Display */}
                <div className="flex flex-col text-black text-sm items-center mt-5 relative">

                    <Image
                        src="/Icons/pet-img.png"
                        alt="Pet"
                        width={80}
                        height={80}
                        onClick={handleClick}
                        className="cat cursor-pointer"
                    />
                    <audio ref={clickSound} src="/audio/soundEffects/catMeow.mp3" preload="auto" />

                    {/* --------- Progress bars ---------- */}
                    <div className="flex flex-col gap-1 text-[10px] w-[80%]">

                        {/* ---------- Hunger bar ---------- */}
                        <div className="flex flex-row gap-2 items-center">
                            <label>Hunger:</label>
                            <div className="bg-[#f8dc97] w-full h-1.25 relative">
                                <div
                                    className={`absolute h-1.25 ${hunger < 40 ? "bg-[#e40303]" : "bg-[#135ec7]"}`}
                                    style={{ width: `${hunger}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* ---------- Content bar ---------- */}
                        <div className="flex flex-row gap-1 items-center">
                            <label>Content:</label>
                            <div className="bg-[#f8dc97] w-full h-1.25 relative">
                                <div
                                    className={`absolute h-1.25 ${content < 40 ? "bg-[#e40303]" : content < 80 ? "bg-[#E2B84B]" : "bg-[#135ec7]"}`}
                                    style={{ width: `${content}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* ---------- Energy bar ---------- */}
                        <div className="flex flex-row gap-2 items-center">
                            <label>Energy:</label>
                            <div className="bg-[#f8dc97] w-full h-1.25 relative">
                                <div
                                    className={`absolute h-1.25 ${energy < 40 ? "bg-[#e40303]" : energy < 80 ? "bg-[#E2B84B]" : "bg-[#135ec7]"}`}
                                    style={{ width: `${energy}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --------- Interactions ---------- */}
                <div className="flex flex-row w-[97%] h-6.25 border-2 border-blue-400 m-1 my-[5%] justify-evenly items-center">

                    <button className="bg-transparent border border-blue-400 w-20 h-6.25 pl-[10%]">
                        <IoFish
                            onClick={handleFeed}
                            className="text-[#F2C14E] text-lg text-center"
                            style={{ cursor: 'url("/Images/paw-img.png") 0 0, pointer' }}
                            title="Food"
                        />
                    </button>

                    <button className="bg-transparent border border-blue-400 w-20 h-6.25">
                        <span onClick={handlePet} className="text-lg cursor-pointer" title="Pet">🫳</span>
                    </button>

                    <button className="bg-transparent border border-blue-400 w-20 h-6.25">
                        <span onClick={handleSleep} className="text-lg cursor-pointer" title="Sleep">🛏️</span>
                    </button>

                </div>

                <audio ref={clickEffects} src="/audio/soundEffects/mouseClick.mp3" preload="auto" />
            </section>
            {/* ------------------------------------ End ----------------------------------- */}




            {/* ----------------------------- MESSAGE CONTAINER ---------------------------- */}
            {/* Message of the day Window */}
            <section className="min-h-38 bg-[#BFD9FF]">

                {/* Tab Header */}
                <div className="w-[97%] h-6.25 bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border border-blue-400 rounded-xs justify-between">
                    <div className="flex flex-row gap-1.25">
                        <h3 className={`text-white font-semibold text-[10px] ${silkscreen.className}`}>Message of the day</h3>
                    </div>
                    <TabButtons />
                </div>

                {/* Message Text */}
                <p className={`text-[#00217c] text-[16px] flex py-1 px-3 ${pixelify.className}`}> Be still, and Know that Im God! -Psalms 46:10  </p>

                {/* Save Icon */}
                <span className="flex flex-row justify-center">
                    <Image
                        src="/Icons/save-img.png"
                        alt="save-icon"
                        width={30}
                        height={30}
                    />
                    💫
                </span>
            </section>
            {/* ------------------------------------ End ----------------------------------- */}

        </div>
    );
}