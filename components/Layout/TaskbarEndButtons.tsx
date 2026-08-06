'use client'

// React Library
import { useState } from "react";
import { useEffect, useRef } from "react";
import Link from "next/link";

// Icons
import '@hackernoon/pixel-icon-library/fonts/iconfont.css';
import { ImWindows } from "react-icons/im";
import { HiMiniSpeakerWave } from "react-icons/hi2";
import { HiMiniSpeakerXMark } from "react-icons/hi2";
import { MdModeNight } from "react-icons/md";
import { MdLightMode } from "react-icons/md";

// Components
import { text } from "stream/consumers";
import TaskbarButtons from "@/components/Layout/TaskbarButtons";

// Fonts
import { pixeloid } from "@/lib/fonts";
import { Pixelify_Sans } from "next/font/google";


const pixelify = Pixelify_Sans({
    variable: "--font-pixelify",
    subsets: ["latin"],
    weight: ["500", "700"],
});



export default function Taskbar() {

    const [isMuteSpeaker, setIsMuteSpeaker] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);

    //To handle sound for clicks
    const clickSound = useRef<HTMLAudioElement>(null);

    const playClick = () => {
        if (!clickSound.current) return;

        clickSound.current.currentTime = 0;
        clickSound.current.play();
    };

    //Combine click sound and speaker switch button
    const handleButtonClick = () => {
        playClick();
        setIsMuteSpeaker((prev) => !prev);
    };

    //Combine click sound and mode switch button
    const handleSwitchClick = () => {
        playClick();
        setIsDarkMode((prev) => !prev);
    };



    const taskbarSpeaker = [
        {
            id: "sound",
            icon: <i className="hn hn-sound-on-solid text-[#4D7FC7] stroke-current  
                            [text-shadow:-1px_-1px_0_#000,_1px_-1px_0_#000,_-1px_1px_0_#000,_1px_1px_0_#000]"></i>,
            iconMute: <i className="hn hn-sound-mute-solid text-[#4D7FC7] stroke-current  
                            [text-shadow:-1px_-1px_0_#000,_1px_-1px_0_#000,_-1px_1px_0_#000,_1px_1px_0_#000]"></i>,
            action: handleButtonClick,
        },
    ];


    const taskbarMode = [

        {
            id: "mode",
            icon: <MdLightMode className="text-[#E2B84B]" />,
            iconDark: <i className="hn hn-moon-solid text-[#4D7FC7] stroke-current  
                            [text-shadow:-1px_-1px_0_#000,_1px_-1px_0_#000,_-1px_1px_0_#000,_1px_1px_0_#000]"></i>,
            action: handleSwitchClick,
        },

    ];


    const [time, setTime] = useState(new Date());
    const formattedDate = time.toLocaleDateString();

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formattedTime = time.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
    });



    return (

        <div className="flex flex-row items-center gap-3 border-l-black border-l-2 pl-[3%]">

            {taskbarSpeaker.map((speaker) => (

                <button key={speaker.id}

                    className="px-2 h-7 text-lg bg-[#4c63fa] border-2 border-t-white border-l-white border-r-gray-700 border-b-gray-700 
                            active:border-t-gray-700 active:border-l-gray-700 active:border-r-white active:border-b-white 
                             flex flex-row items-center text-black cursor-pointer"

                    onClick={handleButtonClick}>
                    {isMuteSpeaker ? speaker.iconMute : speaker.icon}

                </button>

            ))}


            {taskbarMode.map((mode) => (

                <button key={mode.id}

                    className="px-2 h-7 text-lg bg-[#4c63fa] border-2 border-t-white border-l-white border-r-gray-700 border-b-gray-700 
                            active:border-t-gray-700 active:border-l-gray-700 active:border-r-white active:border-b-white
                             flex flex-row items-center text-black cursor-pointer"

                    onClick={handleSwitchClick}>
                    {isDarkMode ? mode.icon : mode.iconDark}

                </button>

            ))}

            <div className={`flex flex-col items-center text-sm text-white px-3 ${pixelify.className}`}>

                <span>{formattedTime}</span>
                <span>{formattedDate}</span>

            </div>

            <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
        </div>

    );
}