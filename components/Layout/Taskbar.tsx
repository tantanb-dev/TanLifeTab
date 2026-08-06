'use client'

// React Library
import { useState } from "react";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

// Fonts
import { pixeloid } from "@/lib/fonts";

// Icons 
import '@hackernoon/pixel-icon-library/fonts/iconfont.css';
import { ImWindows } from "react-icons/im";
import { HiMiniSpeakerWave } from "react-icons/hi2";
import { HiMiniSpeakerXMark } from "react-icons/hi2";
import { MdModeNight } from "react-icons/md";
import { MdLightMode } from "react-icons/md";
import { IoPower } from "react-icons/io5";
import { IoSettingsOutline } from "react-icons/io5";

// Components
import TaskbarButtons from "@/components/Layout/TaskbarButtons";
import TaskbarButtons2 from "@/components/Layout/TaskbarButtons2";
import TaskbarEndButtons from "@/components/Layout/TaskbarEndButtons";


export default function Taskbar() {
    const [isDarkMode, setIsDarkMode] = useState(false);

    // To handle sound for clicks
    const clickSound = useRef<HTMLAudioElement>(null);

    const playClick = () => {
        if (!clickSound.current) return;
        clickSound.current.currentTime = 0;
        clickSound.current.play();
    };

    const handleButtonClick = () => {
        playClick();
    };

    const handleStartClick = () => {
        playClick();
        setStartOpen((prev) => !prev);
    };

    const handleSwitchClick = () => {
        playClick();
        setIsDarkMode((prev) => !prev);
    };

    // Dropdown/up Start Menu
    const startRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleOutsideClick(e: MouseEvent) {
            const target = e.target as Node;
            if (
                startRef.current &&
                !startRef.current.contains(e.target as Node)
            ) {
                setStartOpen(false);
            }
        }

        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, []);

    // State to open menus
    const [startOpen, setStartOpen] = useState(false);

    // Link map
    const links = [
        { name: "🏠 Home", href: "/Home", id: "#Home" },
        { name: "👤 About", href: "/About", id: "#About" },
        { name: "📁 Projects", href: "/Projects", id: "#Projects" },
        { name: "📖 Guestbook", href: "/Guestbook", id: "#Guestbook" },
        { name: "📧 Contact", href: "/Contact", id: "#Contact" },
    ];

    // Button map
    const taskbarButtons = [
        {
            id: "start",
            icon: <ImWindows className="text-xl text-blue-500" />,
            text: "Start",
            action: handleStartClick,
            colour: "#E2B84B"
        },
    ];

    const taskbarMode = [
        {
            id: "mode",
            icon: <MdLightMode className="text-[#E2B84B]" />,
            iconDark: <i className="hn hn-moon-solid text-[#ffffff] stroke-current 
                            [text-shadow:-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000,1px_1px_0_#000]"></i>,
            action: handleSwitchClick,
        },
    ];

    const taskbarItems = [
        { id: "theme", text: "🔂 Theme" },
        { id: "funStuff", text: "👾 Fun Stuff" },
        { id: "secretFolder", text: "📂 Secret Folder" },
        { id: "terminal", text: "🖥️ Terminal" },
        { id: "aboutTanOs", text: "📠 About TanOs" },
    ];

    return (
        <>
            <div
                className="fixed bottom-0 left-0 w-full h-12 bg-[#084497] border-t-2 border-t-blue-400 border-white flex items-center px-[3%] z-50">

                <div className="relative flex items-center justify-between w-full">

                    {/* Left Side: Start Button */}
                    <div className="flex flex-row gap-4">
                        {taskbarButtons.map((button) => (
                            <button
                                key={button.id}
                                onClick={button.action}
                                style={{ backgroundColor: button.colour }}
                                className="px-3 py-1.5 rounded-xs border-2 border-t-white border-l-white border-r-gray-700 border-b-gray-700 
                                active:border-t-gray-700 active:border-l-gray-700 active:border-r-white active:border-b-white 
                                flex flex-row items-center gap-2 text-black cursor-pointer shadow-md">
                                {button.icon}
                                {button.text}
                            </button>
                        ))}
                    </div>



                    {/* Middle: Taskbar Buttons */}
                    <div className="flex-1 flex justify-around">
                        <TaskbarButtons />
                        <TaskbarButtons2 />
                    </div>

                    {/* Right Side: End Buttons */}
                    <TaskbarEndButtons />



                    {/* Start Menu Container - Now Relative to keep it contained */}
                    {startOpen && (
                        <div 
                            ref={startRef}
                            className={`absolute bottom-12 left-0 w-75 h-100 bg-[#071d3b]/95 border-2 border-blue-400 overflow-hidden
                            flex flex-col gap-4 p-4 rounded-lg shadow-2xl ${pixeloid.className}`}
                        >
                            {/* Header Section */}
                            <div className="flex flex-col w-full items-center justify-center bg-blue-600/50 p-3 rounded-md border border-blue-500">
                                <div className="w-16 h-16 rounded-full bg-[#102A43] border-2 border-blue-300 overflow-hidden mb-2 shadow-inner relative">
                                    <Image
                                        src="/tanlifetab-profile.png"
                                        alt="Profile"
                                        fill
                                        sizes="64px"
                                        className="absolute"
                                    />
                                </div>
                                <h3 className="text-[14px] font-bold text-[#f3c44d] uppercase">TanTan B</h3>
                                <p className="text-[10px] text-blue-100 text-center">My Little corner on the web!</p>
                            </div>


                            {/* Menu Content Grid */}
                            <div className="flex flex-row gap-5 h-full">
                                
                                {/* Sidebar (Settings/Power) */}
                                <div className="flex flex-col gap-3 w-12 h-40 bg-[#05162e] rounded-b-md rounded-t-2xl border border-blue-800 items-center py-3 mt-15">

                                    <IoSettingsOutline className="text-lg text-blue-300 hover:text-white cursor-pointer" onClick={handleButtonClick}/>
                                    <div className="flex-1" /> {/* Spacer */}
                                    
                                    {taskbarMode.map((mode) => (
                                        <button
                                            key={mode.id}
                                            className="p-1 text-lg flex items-center justify-center text-[#E2B84B] outline-none cursor-pointer hover:bg-blue-700 rounded"
                                            onClick={handleSwitchClick}
                                        >
                                            {isDarkMode ? mode.icon : mode.iconDark}
                                        </button>
                                    ))}
                                    
                                    <IoPower className="text-lg text-red-400 hover:text-red-300 cursor-pointer mt-auto" onClick={handleButtonClick}/>
                                </div>



                                {/* Links Section */}
                                <div className="flex flex-col w-full gap-4 overflow-y-auto pr-1 scrollbar-none py-2 h-60">
                                    <div className="flex flex-col">
                                        <h4 className="text-[#f3c44d] text-xs font-bold mb-2 pl-1">Pages</h4>
                                        {links.map((link) => (
                                            <Link
                                                key={link.name}
                                                onClick={handleButtonClick}
                                                href={link.href}
                                                className="flex items-center px-2 py-1.5 text-[12px] text-white hover:bg-blue-700 rounded cursor-pointer transition-colors border border-transparent hover:border-blue-400"
                                            >
                                                {link.name}
                                            </Link>
                                        ))}
                                    </div>


                                    <div className="flex flex-col">
                                        <h4 className="text-[#f3c44d] text-xs font-bold mb-2 pl-1">Settings</h4>
                                        {taskbarItems.map((item) => (
                                            <Link
                                                key={item.id}
                                                onClick={handleButtonClick}
                                                href={item.id}
                                                className="flex items-center px-2 py-1.5 text-[12px] text-white hover:bg-blue-700 rounded cursor-pointer transition-colors border border-transparent hover:border-blue-400"
                                            >
                                                {item.text}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
        </>
    );
}