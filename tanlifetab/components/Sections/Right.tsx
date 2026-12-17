"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Patrick_Hand, Pixelify_Sans, Silkscreen } from "next/font/google";
import { BiSolidHeart } from "react-icons/bi";
import { IoFish } from "react-icons/io5";

import TabButtons from "@/components/Ui/TabButtons";

// ==============================  FONTS ==============================
const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: ["400", "700"],
});

const patrick = Patrick_Hand({
    subsets: ["latin"],
    weight: "400",
});

const pixelify = Pixelify_Sans({
    variable: "--font-pixelify",
    subsets: ["latin"],
    weight: ["500", "700"],
});

// ==============================  DATA ==============================
const COOL_LINKS = [
    { label: "Neocities", href: "https://neocities.org/" },
    { label: "Geocities", href: "https://geocities.restorativland.org/" },
    { label: "PixelIcon Library", href: "https://pixeliconlibrary.com/" },
    { label: "React Icons", href: "https://react-icons.github.io/react-icons/" },
    { label: "Moe Walls", href: "https://moewalls.com/" },
    { label: "Pixabay", href: "https://pixabay.com/" },
    { label: "emoji.gg", href: "https://emoji.gg/" },
    { label: "JoyPixels", href: "https://app.joypixels.com/" },
    { label: "itch.io", href: "https://itch.io/" },
];

// ==============================  REUSABLE TITLE BAR ==============================
function WindowTitleBar({ title }: { title: string }) {
    return (
        <div className="h-7 bg-(--palette-blue-400) border-b border-[#397EBB] shadow shadow-blue-100 relative">
            <div className="absolute h-full w-full bg-transparent border-t-2 border-l-2 border-(--palette-blue-200) rounded-xs flex flex-row items-center justify-between px-1">
                <h3 className={`text-[#E1EDF5] text-[10px] ${silkscreen.className}`}>
                    {title}
                </h3>
                <TabButtons />
            </div>
        </div>
    );
}

// ==============================  RIGHT SECTION COMPONENT ==============================
export default function RightSection() {
    // ------------------------------- state ------------------------------
    const [hunger, setHunger] = useState(80);
    const [content, setContent] = useState(80);
    const [energy, setEnergy] = useState(80);

    // ------------------------------- audio refs ------------------------------
    const meowSound = useRef<HTMLAudioElement>(null);
    const clickSound = useRef<HTMLAudioElement>(null);

    const playSound = (ref: React.RefObject<HTMLAudioElement | null>) => {
        if (!ref.current) return;
        ref.current.currentTime = 0;
        ref.current.play().catch(() => { });
    };

    // ------------------------------- effects ------------------------------
    useEffect(() => {
        const hungerTimer = setInterval(() => {
            setHunger((prev) => Math.max(prev - 10, 0));
        }, 29 * 1000);

        const energyTimer = setInterval(() => {
            setEnergy((prev) => Math.max(prev - 10, 0));
        }, 22 * 1000);

        const contentTimer = setInterval(() => {
            setContent((prev) => Math.max(prev - 10, 0));
        }, 15 * 1000);

        return () => {
            clearInterval(hungerTimer);
            clearInterval(energyTimer);
            clearInterval(contentTimer);
        };
    }, []);

    // ------------------------------- handlers ------------------------------
    const handleFeed = () => {
        playSound(clickSound);
        setHunger((prev) => Math.min(prev + 10, 100));
    };

    const handlePet = () => {
        playSound(clickSound);
        setContent((prev) => Math.min(prev + 10, 100));
    };

    const handleSleep = () => {
        playSound(clickSound);
        setEnergy((prev) => Math.min(prev + 10, 100));
    };

    // ------------------------------- stats config ------------------------------
    const stats = [
        {
            label: "Hunger",
            value: hunger,
            gap: "gap-2",
            barColor: hunger < 40 ? "bg-[#e40303]" : "bg-[#135ec7]",
        },
        {
            label: "Content",
            value: content,
            gap: "gap-1",
            barColor:
                content < 40
                    ? "bg-[#e40303]"
                    : content < 80
                        ? "bg-[#E2B84B]"
                        : "bg-[#135ec7]",
        },
        {
            label: "Energy",
            value: energy,
            gap: "gap-2",
            barColor:
                energy < 40
                    ? "bg-[#e40303]"
                    : energy < 80
                        ? "bg-[#E2B84B]"
                        : "bg-[#135ec7]",
        },
    ];

    return (
        <div className="flex flex-col gap-3 w-full xl:w-62.5">
            {/* ==============================  LINKS CONTAINER ============================== */}
            <section className="min-h-70 flex flex-col overflow-hidden border-2 border-[#397EBB] bg-(--palette-bfd9ff) window-glow rounded-xs">
                <WindowTitleBar title="Links.exe" />

                {/* ------------------------------- cool links label ------------------------------ */}
                <div className="flex flex-row text-blue-500 items-center text-[12px] px-2.5 py-3">
                    <BiSolidHeart className="text-blue-300" />
                    <BiSolidHeart className="text-blue-300" />
                    <p>Cool Links</p>
                    <BiSolidHeart className="text-blue-300" />
                    <BiSolidHeart className="text-blue-300" />
                </div>

                {/* ------------------------------- links list ------------------------------ */}
                <div
                    className={`flex flex-col text-[#4D7FC7] text-[14px] gap-1 px-3.75 py-1.25 min-h-40 max-h-40 w-auto mx-1.25 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-none underline ${patrick.className}`}
                >
                    {COOL_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </section>

            {/* ==============================  PET CONTAINER ============================== */}
            <section className="min-h-53.5 flex flex-col overflow-hidden border-2 border-[#397EBB] bg-(--palette-bfd9ff) window-glow rounded-xs">
                <WindowTitleBar title="Pet.exe" />

                <div className="flex flex-col gap-3 mt-4 text-black text-sm relative">
                    {/* ------------------------------- pet display ------------------------------ */}
                    <Image
                        src="/Icons/pet-Cat.png"
                        alt="Pet"
                        width={70}
                        height={70}
                        onClick={() => playSound(meowSound)}
                        className="cat ml-15 cursor-pointer"
                    />

                    {/* ------------------------------- progress bars ------------------------------ */}
                    <div className="flex flex-col text-[10px] text-(--palette-010c1e) w-[80%] ml-2 mt-1">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className={`flex flex-row ${stat.gap} items-center text-sm`}
                            >
                                <span>{stat.label}:</span>
                                <div className="bg-[#f8dc97] w-full h-2 relative">
                                    <div
                                        className={`absolute h-2 transition-all duration-300 ${stat.barColor}`}
                                        style={{ width: `${stat.value}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ------------------------------- interaction buttons ------------------------------ */}
                    <div className="flex flex-row w-full h-6.25 border-t border-[#397EBB] justify-evenly items-center">
                        <button
                            type="button"
                            onClick={handleFeed}
                            title="Food"
                            className="bg-transparent border-r border-[#397EBB] w-20 h-6.25 flex items-center justify-center"
                            style={{ cursor: 'url("/Images/paw-img.png") 0 0, pointer' }}
                        >
                            <IoFish className="text-[#F2C14E] text-lg" />
                        </button>

                        <button
                            type="button"
                            onClick={handlePet}
                            title="Pet"
                            className="bg-transparent border-r border-[#397EBB] w-20 h-6.25 flex items-center justify-center cursor-pointer"
                        >
                            <span className="text-lg">🫳</span>
                        </button>

                        <button
                            type="button"
                            onClick={handleSleep}
                            title="Sleep"
                            className="bg-transparent w-20 h-6.25 flex items-center justify-center cursor-pointer"
                        >
                            <span className="text-lg">🛏️</span>
                        </button>
                    </div>
                </div>

                {/* ------------------------------- audio elements ------------------------------ */}
                <audio
                    ref={meowSound}
                    src="/audio/soundEffects/catMeow.mp3"
                    preload="auto"
                />
                <audio
                    ref={clickSound}
                    src="/audio/soundEffects/mouseClick.mp3"
                    preload="auto"
                />
            </section>

            {/* ==============================  MESSAGE OF THE DAY CONTAINER ============================== */}
            <section className="min-h-38 flex flex-col gap-2 overflow-hidden border-2 border-[#397EBB] bg-(--palette-bfd9ff) window-glow rounded-xs">
                <WindowTitleBar title="Message Of The Day" />

                {/* ------------------------------- message text ------------------------------ */}
                <p className={`text-[#0c3479] text-[16px] flex py-1 px-3 ${pixelify.className}`}>
                    Be still, and know that I am God! - Psalms 46:10
                </p>

                {/* ------------------------------- save icon ------------------------------ */}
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
        </div>
    );
}
