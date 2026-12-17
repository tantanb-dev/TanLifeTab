/* eslint-disable react-hooks/refs */
'use client'

// =======================================================
// Imports
// =======================================================
import { useState, useEffect, useRef } from "react";

import '@hackernoon/pixel-icon-library/fonts/iconfont.css';
import { ImWindows } from "react-icons/im";
import { MdLightMode } from "react-icons/md";

import { pixeloid } from "@/lib/fonts";
import { Pixelify_Sans } from "next/font/google";

import TaskbarButtons from "@/components/Layout/TaskbarButtons";

interface TaskbarEndButtonsProps {
    isDarkMode: boolean;
    onThemeToggle: () => void;
}


// =======================================================
// Fonts Configuration
// =======================================================
const pixelify = Pixelify_Sans({
    variable: "--font-pixelify",
    subsets: ["latin"],
    weight: ["500", "700"],
});


export default function Taskbar({ isDarkMode, onThemeToggle }: TaskbarEndButtonsProps) {

    // --------------------------------- State & Refs -----------------------------
    
    // Controls whether the speaker is muted.
    const [isMuteSpeaker, setIsMuteSpeaker] = useState(false);

    // Reference to the taskbar click sound.
    const clickSound = useRef<HTMLAudioElement>(null);

    // Controls the current time.
    const [time, setTime] = useState(new Date());


    // --------------------------------- Sound Handling ---------------------------
    
    // Plays the standard mouse click sound.
    const playClick = () => {
        if (!clickSound.current) return;

        clickSound.current.currentTime = 0;
        clickSound.current.play();
    };


    // --------------------------------- Event Handlers ---------------------------
    
    // Toggles the speaker mute state and plays click sound.
    const handleMuteClick = () => {
        playClick();
        const nextMuted = !isMuteSpeaker;
        setIsMuteSpeaker(nextMuted);
        document.documentElement.dataset.musicMuted = String(nextMuted);
        window.dispatchEvent(new CustomEvent("music-mute-change", { detail: nextMuted }));
    };

    // Toggles the shared site theme and plays click sound.
    const handleModeSwitch = () => {
        onThemeToggle();
    };


    // --------------------------------- Clock Logic ------------------------------
    
    // Updates the clock every second.
    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // Formats the time (e.g., "10:30 PM")
    const formattedTime = time.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
    });

    // Formats the date (e.g., "11/23/2024")
    const formattedDate = time.toLocaleDateString();


    // --------------------------------- System Tray Icons ------------------------
    
    // Speaker icon map
    const taskbarSpeaker = [
        {
            id: "sound",
            icon: <i className="hn hn-sound-on-solid text-[#4D7FC7] stroke-current  
                            [text-shadow:-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000,1px_1px_0_#000]"></i>,
            iconMute: <i className="hn hn-sound-mute-solid text-[#4D7FC7] stroke-current  
                            [text-shadow:-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000,1px_1px_0_#000]"></i>,
            action: handleMuteClick,
        },
    ];

    // Dark/Light Mode icon map
    const taskbarMode = [
        {
            id: "mode",
            icon: <MdLightMode className="text-[#E2B84B]" />,
            iconDark: <i className="hn hn-moon-solid text-[#4D7FC7] stroke-current  
                            [text-shadow:-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000,1px_1px_0_#000]"></i>,
            action: handleModeSwitch,
        },
    ];


    // --------------------------------- Main Render ------------------------------
    
    return (
        <>
            {/* --------------------------- TASKBAR CONTAINER -------------------------- */}
            <div className="flex flex-row items-center gap-3 border-l-black border-l-2 ml-[10%]">

                {/* System Tray (Speaker, Mode, Clock) */}
                <div className="flex flex-row items-center gap-2 px-2">
                    
                    {/* Speaker Button */}
                    {taskbarSpeaker.map((speaker) => (
                        <button 
                            key={speaker.id}
                            onClick={speaker.action}
                            className="px-2 h-7 text-lg bg-[#4c63fa] border-2 border-t-white border-l-white border-r-gray-700 border-b-gray-700 
                            active:border-t-gray-700 active:border-l-gray-700 active:border-r-white active:border-b-white 
                            flex flex-row items-center text-black cursor-pointer">
                            {isMuteSpeaker ? speaker.iconMute : speaker.icon}
                        </button>
                    ))}

                    {/* Mode Button */}
                    {taskbarMode.map((mode) => (
                        <button 
                            key={mode.id}
                            onClick={mode.action}
                            className="px-2 h-7 text-lg bg-[#4c63fa] border-2 border-t-white border-l-white border-r-gray-700 border-b-gray-700 
                            active:border-t-gray-700 active:border-l-gray-700 active:border-r-white active:border-b-white
                            flex flex-row items-center text-black cursor-pointer">
                            {isDarkMode ? mode.iconDark : mode.icon}
                        </button>
                    ))}

                    {/* Clock Display */}
                    <div className={`flex flex-col items-center text-sm text-white px-3 ${pixelify.className}`}>
                        <span>{formattedTime}</span>
                        <span>{formattedDate}</span>
                    </div>
                </div>

                {/* Click Sound */}
                <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
            </div>
            {/* ------------------------------------ End ----------------------------------- */}
        </>
    );
}