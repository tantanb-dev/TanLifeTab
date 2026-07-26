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



export default function TaskbarButtons() {

    // =======================================================
    // Sounds
    // =======================================================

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



    // =======================================================
    // Stats Menu
    // =======================================================

    // Controls whether the Stats menu is open.
    const [statsOpen, setStatsOpen] = useState(false);

    // Detects clicks outside the Stats menu.
    const statsRef = useRef<HTMLDivElement>(null);

    // Opens and closes the Stats menu.
    const handleStatsClick = () => {
        playClick();

        setStatsOpen(prev => !prev);
    };



    // =======================================================
    // Notes Menu
    // =======================================================

    // Controls whether the Notes menu is open.
    const [notesOpen, setNotesOpen] = useState(false);

    // Detects clicks outside the Notes menu.
    const notesRef = useRef<HTMLDivElement>(null);

    // Visitor checklist displayed in Notes.
    const [tasks, setTasks] = useState([
        { id: 1, name: "Browse Site", icon: <FaRegCircle />, completed: false },
        { id: 2, name: "Play with cat", icon: <FaRegCircle />, completed: false },
        { id: 3, name: "Play a song", icon: <FaRegCircle />, completed: false },
        { id: 4, name: "Find secret items", icon: <FaRegCircle />, completed: false },
        { id: 5, name: "Sign the Guestbook", icon: <FaRegCircle />, completed: false },
    ]);

    // Opens and closes the Notes menu.
    const handleNotesClick = () => {
        playClick();
        
        setNotesOpen(prev => !prev);
    };

    // Marks a task as complete or incomplete.
    const handleAchievement = (id: number) => {
        achievementClick();

        setTasks(prev =>
            prev.map(task =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    };



    // =======================================================
    // Links Menu
    // =======================================================

    // Controls whether the Links menu is open.
    const [linksOpen, setLinksOpen] = useState(false);

    // Detects clicks outside the Links menu.
    const linksRef = useRef<HTMLDivElement>(null);

    // Opens and closes the Links menu.
    const handleLinksClick = () => {
        playClick();

        setLinksOpen(prev => !prev);
    };



    // =======================================================
    // Outside Click Detection
    // =======================================================

    // Closes open menus when clicking outside them.
    useEffect(() => {

        function handleOutsideClick(e: MouseEvent) {
            const target = e.target as Node;

            if (
                statsRef.current &&
                !statsRef.current.contains(target)
            ) {
                setStatsOpen(false);
            }

            if (
                notesRef.current &&
                !notesRef.current.contains(target)
            ) {
                setNotesOpen(false);
            }

            if (
                linksRef.current &&
                !linksRef.current.contains(target)
            ) {
                setLinksOpen(false);
            }
        }

        document.addEventListener("mousedown", handleOutsideClick);

        return () =>
            document.removeEventListener("mousedown", handleOutsideClick);

    }, []);



    // =======================================================
    // Taskbar Buttons
    // =======================================================

    const taskbarButtons = [
        {
            id: "Stats",
            icon: <i className="text-xl hn hn-credit-card" title="System Stats"></i>,
            action: handleStatsClick,
        },
        {
            id: "Notes",
            icon: <FaNotesMedical className="text-[16px]" title="Tasks" />,
            action: handleNotesClick,
        },
        {
            id: "Links",
            icon: <i className="text-[16px] hn hn-external-link-solid" title="Links"></i>,
            action: handleLinksClick,
        }
    ];

    // =======================================================
    // JSX
    // =======================================================

    return (
        <>
            {/* Taskbar Buttons */}
                        <div className="flex flex-row items-center gap-[15%]">


                <div className="flex flex-row items-center h-8 w-auto rounded-[5px] bg-[#4c63fa] border-1 border-white">
                    {taskbarButtons.map((button) => (
                        <button key={button.id}

                            onClick={button.action}

                            className="flex flex-row items-center text-black border-1 border-t-0 border-l-white border-r-gray-700 border-b-0 
                            active:border-t-0 active:border-l-gray-700 active:border-r-white active:border-b-0 h-8 px-6 rounded-[5px]
                        cursor-pointer">

                            {button.icon}


                        </button>
                    ))}
                </div>

            </div>
            
            {/* Click Sound */}
            <audio
                ref={clickSound}
                src="/audio/soundeffects/mouseClick.mp3"
                preload="auto"
            />

    

            {/* Stats Menu */}
              {statsOpen && (

                <div ref={statsRef} className={`absolute bottom-15 w-100 h-70 bg-[#071d3b]/95 flex flex-row gap-5 ml-[15%] rounded-[5px] ${pixeloid.className}`}>


                    <div className="flex flex-row">
                    </div>
                </div>
            )}




            {/* Notes Menu */}
              {notesOpen && (

                <div ref={notesRef} className={`absolute bottom-15 w-75 h-70 bg-[#071d3b]/95 flex flex-col gap-2 ml-[20%] rounded-[5px] ${pixeloid.className}`}>

                    {/* Heading */}
                    <div className="flex flex-row justify-between py-3 border-b-1 border-[#ffffff] border-dashed">

                        <span className="flex flex-row text-sm gap-2 items-center justify-center bg-[#000000] w-20 h-8 rounded-[20px] text-[12px] mx-2 shrink-0">

                            <FaNoteSticky />

                            <h3 className="text-center text-[12px]"> Tasks </h3>

                        </span>

                        <span onClick={handleNotesClick} className="flex flex-row items-center justify-center text-blue-500 py-[10px] h-6 w-6 rounded-full text-xl mx-3 cursor-pointer">

                            <TiDeleteOutline />

                        </span>

                    </div>

                    {/* Body */}
                    {tasks.map((task) => (

                        <div key={task.id}
                            className="flex flex-col text-[10px] items-center">

                            <span className="flex flex-row gap-2 items-center pl-4 bg-[#000000] w-50 h-8 rounded-[20px]">

                                <span
                                    className="cursor-pointer"
                                    onClick={() => handleAchievement(task.id)}>

                                    {task.completed ? <TiDeleteOutline className=" text-sm" /> : <FaRegCircle />}

                                </span>


                                {task.name}

                            </span>

                            <audio ref={achievementSound} src="/audio/SoundEffects/achievementSound.mp3" preload="auto" />

                        </div>

                    ))}

                </div>

            )}

            {/* Achievement Sound */}
            <audio
                ref={achievementSound}
                src="/audio/SoundEffects/achievementSound.mp3"
                preload="auto"
            />



            {/* Links Menu */}
             {linksOpen && (

                <div ref={linksRef} className={`absolute bottom-12 w-85 h-12 bg-[#071d3b]/95 flex flex-row gap-3 items-center ml-[25%] rounded-[10px] pl-2 
                    overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${pixeloid.className}`}>


                    <span onClick={handleLinksClick}
                        className="bg-[#000000] text-center py-[10px] h-8 w-8 rounded-full text-[12px] shrink-0 cursor-pointer">
                        <i className="hn hn-link-solid" title="Social Links"></i>
                    </span>

                    <Link href=""
                        className="flex flex-row gap-2 items-center justify-center bg-[#000000] w-30 h-8 rounded-[20px] text-[12px] shrink-0">
                        <Image
                            src="/Icons/pinterest.svg"
                            alt="pinterest-icon"
                            width={12}
                            height={12}
                            className="bg-[#f5d60d] w-[12px] h-[12px] rounded-full"
                        />
                        <p>iam.shy</p>
                    </Link>

                    <Link href=""
                        className="flex flex-row gap-2 items-center justify-center bg-[#000000] w-30 h-8 rounded-[20px] text-[12px] shrink-0">
                        <Image
                            src="/Icons/github.svg"
                            alt="github-icon"
                            width={12}
                            height={12}
                            className="bg-[#0d4ff5] w-[12px] h-[12px] rounded-full"
                        />
                        <p>TanTan B</p>
                    </Link>

                </div>
            )}
        </>
    );
}