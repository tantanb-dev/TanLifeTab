'use client'

// =======================================================
// Imports
// =======================================================
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

import { pixeloid } from "@/lib/fonts";
import '@hackernoon/pixel-icon-library/fonts/iconfont.css';

import { FaNotesMedical } from "react-icons/fa6";
import { FaNoteSticky } from "react-icons/fa6";
import { FaRegCircle } from "react-icons/fa";
import { TiDeleteOutline } from "react-icons/ti";
import { PiFlowerLotus } from "react-icons/pi";
import { MdSimCardDownload } from "react-icons/md";
import { BsHourglassSplit } from "react-icons/bs";
import { MdOutlineNotStarted, MdOutlineMotionPhotosPaused, MdRestartAlt } from "react-icons/md";



export default function taskbarButtons2() {

    //To handle sound for clicks
    const clickSound = useRef<HTMLAudioElement>(null);

    const playClick = () => {
        if (!clickSound.current) return;

        clickSound.current.currentTime = 0;
        clickSound.current.play();
    };

    //Click sound 
    const handleButtonClick = () => {
        playClick();
    };

    //Combine the click sound and the Clock menu
    const handleClockClick = () => {
        playClick();

        setClockOpen((prev) => {
            console.log("Previous:", prev);
            return !prev;
        });
    };

    //Combine the click sound and the Zen menu
    const handleZenClick = () => {
        playClick();

        setZenOpen((prev) => {
            console.log("Previous:", prev);
            return !prev;
        });
    };

    // Reference to the achievement sound.
    const achievementSound = useRef<HTMLAudioElement>(null);

    // Plays the achievement sound effect.
    const achievementClick = () => {
        if (!achievementSound.current) return;

        achievementSound.current.currentTime = 0;
        achievementSound.current.play();
    };


    //Zen & Clock
    const [clockOpen, setClockOpen] = useState(false);
    const [zenOpen, setZenOpen] = useState(false);

    const clockRef = useRef<HTMLDivElement>(null);
    const zenRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleOutsideClick(e: MouseEvent) {
            const target = e.target as Node;

            if (
                clockRef &&
                clockRef.current &&
                !clockRef.current.contains(target)
            ) {
                setZenOpen(false);
            }

            if (
                zenRef &&
                zenRef.current &&
                !zenRef.current.contains(target)
            ) {
                setClockOpen(false);
            }

        }

        document.addEventListener("mousedown", handleOutsideClick);

        return () =>
            document.removeEventListener("mousedown", handleOutsideClick);

    },
        []);



    //Link map
    const links = [
        { name: "🏠 Home", href: "/Home", id: "#Home" },
        { name: "👤 About", href: "/About", id: "#About" },
        { name: "📁 Projects", href: "/Projects", id: "#Projects" },
        { name: "📖 Guestbook", href: "/Guestbook", id: "#Guestbook" },
        { name: "📧 Contact", href: "/Contact", id: "#Contact" },
    ];


    //Buttons map
    const taskbarButtons2 = [
        {
            id: "Clock",
            icon: <i className="hn hn-clock-solid" title="Clock" ></i>,
            action: handleClockClick,
        },

        {
            id: "Zen",
            icon: <PiFlowerLotus className="text-lg" title="Zen Mode" />,
            action: handleZenClick,
        },

        {
            id: "Download",
            icon: <MdSimCardDownload title="Download" />,
            action: handleButtonClick,
        },
    ]


    //Timer state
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
                achievementClick();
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
    const handleTimer = () => {
        setIsRunning(prev => !prev);
    };

    // Resets the timer back to 00:00.
    const handleReset = () => {
        setIsRunning(false);
        setMinutes(0);
        setSeconds(0);
    };

    return (
        <>
            <div className="flex flex-row items-center h-8 w-auto rounded-[5px] bg-[#4c63fa] border-1 border-white">
                {taskbarButtons2.map((button2) => (

                    <button key={button2.id}

                        onClick={button2.action}

                        className="flex flex-row items-center text-black border-1 border-t-0 border-l-white border-r-gray-700 border-b-0 
                            active:border-t-0 active:border-l-gray-700 active:border-r-white active:border-b-0 h-8 px-6 rounded-[5px]
                        cursor-pointer">

                        {button2.icon}

                    </button>
                ))}
            </div>


            <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />


            {/* Clock Menu */}
            {clockOpen && (

                <div ref={clockRef} className={`absolute bottom-15 w-100 h-70 bg-[#071d3b]/95 flex flex-col gap-2 ml-[42%] rounded-[5px] ${pixeloid.className}`}>

                    {/* Heading */}
                    <div className="flex flex-row justify-between py-2 border-b-1 border-[#ffffff] border-dashed">

                        <span className="flex flex-row text-sm gap-2 items-center justify-center bg-[#000000] w-20 h-8 rounded-[20px] text-[12px] mx-2 shrink-0">

                            <BsHourglassSplit />

                            <h3 className="text-center text-[12px]"> Timer </h3>

                        </span>

                        <span onClick={ handleClockClick} className="flex flex-row items-center justify-center text-blue-500 py-[10px] h-6 w-6 mx-2 rounded-full text-xl cursor-pointer">

                            <TiDeleteOutline />

                        </span>

                    </div>

                    {/* Body */}
                    <div className="flex flex-col gap-5 items-center my-10">

                        <div className="flex items-center text-5xl gap-2">

                            <input
                                type="number"
                                min={0}
                                max={99}
                                value={minutes}
                                onChange={(e) => setMinutes(Number(e.target.value))}
                                disabled={isRunning}
                                className="w-20 bg-transparent text-center outline-none"
                            />

                            :

                            <input
                                type="number"
                                min={0}
                                max={59}
                                value={seconds}
                                onChange={(e) => setSeconds(Number(e.target.value))}
                                disabled={isRunning}
                                className="w-20 bg-transparent text-center outline-none"
                            />

                        </div>

                        {/* Timer BUttons */}
                        <span className="flex flex-row gap-5">

                            <button onClick={handleTimer} className="text-2xl cursor-pointer bg-black rounded-full p-2" title="Start">

                                {isRunning ? <MdOutlineMotionPhotosPaused /> : <MdOutlineNotStarted />}

                            </button>

                            <button onClick={handleReset} className="text-2xl cursor-pointer bg-black rounded-full p-2" title="Reset">

                                <MdRestartAlt />

                            </button>

                        </span>

                    </div>


                </div>
            )}


            {/* Zen Menu */}
            {zenOpen && (

                <div ref={zenRef} className={`absolute bottom-14 w-full h-[90vh] bg-[#071d3b]/95 flex flex-row gap-5 rounded-[5px] ${pixeloid.className}`}>


                    <div className="flex flex-row">
                    </div>
                </div>
            )}

        </>
    );
}