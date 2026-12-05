/* eslint-disable react-hooks/refs */
'use client'

// =======================================================
// Imports
// =======================================================
import { useState, useEffect, useRef } from "react";

import { pixeloid } from "@/lib/fonts";
import '@hackernoon/pixel-icon-library/fonts/iconfont.css';

import { PiFlowerLotus } from "react-icons/pi";
import { MdSimCardDownload } from "react-icons/md";
import { BsHourglassSplit } from "react-icons/bs";
import { TiDeleteOutline } from "react-icons/ti";
import { 
    MdOutlineNotStarted, 
    MdOutlineMotionPhotosPaused, 
    MdRestartAlt 
} from "react-icons/md";


export default function TaskbarButtons2() {

    // --------------------------------- Sounds ---------------------------------
    
    // Reference to the taskbar click sound.
    const clickSound = useRef<HTMLAudioElement>(null);

    // Plays the standard mouse click sound.
    const playClick = () => {
        if (!clickSound.current) return;
        clickSound.current.currentTime = 0;
        clickSound.current.play();
    };

    // Reference to the achievement sound.
    const achievementSound = useRef<HTMLAudioElement>(null);

    // Plays the achievement sound effect.
    const achievementClick = () => {
        if (!achievementSound.current) return;
        achievementSound.current.currentTime = 0;
        achievementSound.current.play();
    };


    // ------------------------------- State & Refs -----------------------------
    
    // Controls whether the Clock menu is open.
    const [clockOpen, setClockOpen] = useState(false);
    const clockRef = useRef<HTMLDivElement>(null);

    // Controls whether the Zen mode overlay is open.
    const [zenOpen, setZenOpen] = useState(false);
    const zenRef = useRef<HTMLDivElement>(null);


    // ------------------------------ Timer Logic -------------------------------
    
    const [minutes, setMinutes] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    // Counts the timer down while it is running.
    useEffect(() => {
        if (!isRunning) return;

        const timer = setInterval(() => {
            if (minutes === 0 && seconds === 0) {
                clearInterval(timer);
                setIsRunning(false);
                achievementClick(); // Play sound when finished
                return;
            }

            if (seconds === 0) {
                setMinutes(prev => prev - 1);
                setSeconds(59);
            } else {
                setSeconds(prev => prev - 1);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [isRunning, minutes, seconds]);

    // Starts or pauses the timer.
    const handleTimerToggle = () => {
        playClick();
        setIsRunning(prev => !prev);
    };

    // Resets the timer back to 00:00.
    const handleReset = () => {
        playClick();
        setIsRunning(false);
        setMinutes(0);
        setSeconds(0);
    };


    // ---------------------------- Menu Handlers -------------------------------
    
    // Opens/closes Clock and plays sound.
    const handleClockClick = () => {
        playClick();
        setClockOpen(prev => !prev);
    };

    // Opens/closes Zen Mode and plays sound.
    const handleZenClick = () => {
        playClick();
        setZenOpen(prev => !prev);
    };
    
    // Placeholder for download action
    const handleDownloadClick = () => {
        playClick();
        // Add download logic here later
    };


    // ----------------------- Outside Click Detection --------------------------
    
    useEffect(() => {
        function handleOutsideClick(e: MouseEvent) {
            const target = e.target as Node;

            // Close Clock if clicking outside
            if (clockRef.current && !clockRef.current.contains(target)) {
                setClockOpen(false);
            }

            // Close Zen if clicking outside (optional, depending on UX)
            if (zenRef.current && !zenRef.current.contains(target)) {
                setZenOpen(false);
            }
        }

        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, []);


    // --------------------------- Taskbar Buttons Map --------------------------
    
    const taskbarButtons = [
        {
            id: "Clock",
            icon: <i className="hn hn-clock-solid" title="Clock / Timer"></i>,
            action: handleClockClick,
        },
        {
            id: "Zen",
            icon: <PiFlowerLotus className="text-lg" title="Zen Mode" />,
            action: handleZenClick,
        },
        {
            id: "Download",
            icon: <MdSimCardDownload title="Download CV" />,
            action: handleDownloadClick,
        },
    ];


    return (
        <>
            {/* --------------------------- TASKBAR BUTTONS ---------------------------- */}
            <div className="flex flex-row items-center h-8 w-auto rounded-[5px] bg-[#4c63fa] border border-white">
                {taskbarButtons.map((button) => (
                    <button
                        key={button.id}
                        onClick={button.action}
                        className="flex flex-row items-center text-black border border-t-0 border-l-white border-r-gray-700 border-b-0 
                        active:border-t-0 active:border-l-gray-700 active:border-r-white active:border-b-0 h-8 px-6 rounded-[5px]
                        cursor-pointer">
                        {button.icon}
                    </button>
                ))}
            </div>
            {/* ------------------------------------ End ----------------------------------- */}


            {/* -------------------------------- CLOCK MENU ------------------------------ */}
            {clockOpen && (
                <div ref={clockRef} className={`absolute bottom-12 right-10 w-64 h-48 bg-[#071d3b]/95 flex flex-col gap-2 left-1/2 -translate-x-1/2 ml-[8%] rounded-[5px] shadow-lg ${pixeloid.className}`}>
                    
                    {/* Heading */}
                    <div className="flex flex-row justify-between py-2 border-b border-[#ffffff] border-dashed px-2">
                        <span className="flex flex-row text-sm gap-2 items-center justify-center bg-[#000000] w-24 h-8 rounded-[20px] text-[12px] shrink-0">
                            <BsHourglassSplit />
                            <h3 className="text-center text-[12px]">Timer</h3>
                        </span>
                        
                        <span 
                            onClick={handleClockClick} 
                            className="flex items-center justify-center text-blue-500 hover:text-white py-2 h-6 w-6 mx-2 rounded-full text-xl cursor-pointer"
                        >
                            <TiDeleteOutline />
                        </span>
                    </div>

                    {/* Body */}
                    <div className="flex flex-col gap-4 items-center justify-center flex-1">
                        
                        {/* Display */}
                        <div className="flex items-center text-4xl text-yellow-300 font-mono gap-1">
                            <input
                                type="number"
                                min={0}
                                max={99}
                                value={String(minutes).padStart(2, '0')}
                                onChange={(e) => setMinutes(Number(e.target.value))}
                                disabled={isRunning}
                                className="w-16 bg-transparent text-center outline-none focus:bg-[#000000]/50 rounded"
                            />
                            <span>:</span>
                            <input
                                type="number"
                                min={0}
                                max={59}
                                value={String(seconds).padStart(2, '0')}
                                onChange={(e) => setSeconds(Number(e.target.value))}
                                disabled={isRunning}
                                className="w-16 bg-transparent text-center outline-none focus:bg-[#000000]/50 rounded"
                            />
                        </div>

                        {/* Controls */}
                        <div className="flex flex-row gap-4 mt-2">
                            <button 
                                onClick={handleTimerToggle} 
                                className="text-xl cursor-pointer bg-black hover:bg-gray-800 text-white rounded-full p-2 transition-colors" 
                                title={isRunning ? "Pause" : "Start"}
                            >
                                {isRunning ? <MdOutlineMotionPhotosPaused /> : <MdOutlineNotStarted />}
                            </button>
                            
                            <button 
                                onClick={handleReset} 
                                className="text-xl cursor-pointer bg-black hover:bg-gray-800 text-white rounded-full p-2 transition-colors" 
                                title="Reset"
                            >
                                <MdRestartAlt />
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* ------------------------------------ End ----------------------------------- */}


            {/* -------------------------------- ZEN MODE -------------------------------- */}
            {zenOpen && (
                <div ref={zenRef} className={`fixed inset-0 z-50 bg-[#071d3b]/95 backdrop-blur-sm flex flex-col items-center justify-center ${pixeloid.className}`}>
                    
                    {/* Zen Content */}
                    <div className="flex flex-col items-center gap-6 text-center">
                        <PiFlowerLotus className="text-6xl text-pink-300 animate-pulse" />
                        <h2 className="text-2xl text-white tracking-widest">ZEN MODE ACTIVE</h2>
                        <p className="text-sm text-gray-300">Distractions minimized. Breathe.</p>
                        
                        <button 
                            onClick={handleZenClick}
                            className="mt-8 px-6 py-2 bg-[#4c63fa] hover:bg-[#3a4fd0] text-white rounded-[5px] border border-white text-xs cursor-pointer transition-all"
                        >
                            Exit Zen Mode
                        </button>
                    </div>
                </div>
            )}
            {/* ------------------------------------ End ----------------------------------- */}


            {/* ----------------------------- Sound Effects ---------------------------- */}
            <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
            <audio ref={achievementSound} src="/audio/SoundEffects/achievementSound.mp3" preload="auto" />
            {/* ------------------------------------ End ----------------------------------- */}
        </>
    );
}