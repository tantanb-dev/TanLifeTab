'use client'
import { useState } from "react";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ImWindows } from "react-icons/im";
import { pixeloid } from "@/lib/fonts";
import '@hackernoon/pixel-icon-library/fonts/iconfont.css';
import { HiMiniSpeakerWave } from "react-icons/hi2";
import { HiMiniSpeakerXMark } from "react-icons/hi2";
import { MdModeNight } from "react-icons/md";
import { MdLightMode } from "react-icons/md";
import { text } from "stream/consumers";
import TaskbarButtons from "@/components/Layout/TaskbarButtons";
import TaskbarButtons2 from "@/components/Layout/TaskbarButtons2";
import TaskbarEndButtons from "@/components/Layout/TaskbarEndButtons";




export default function Taskbar() {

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


    //Combine the click sound and the dropdown/up menu
    const handleStartClick = () => {
        playClick();

        //Opens and closes the menu
        setStartOpen((prev) => {
            console.log("Previous:", prev);
            return !prev;
        });
    };



    //Dropdown/up Start Menu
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

        return () =>
            document.removeEventListener("mousedown", handleOutsideClick);

    }, []);

    const [startOpen, setStartOpen] = useState(false);




    //Link map
    const links = [
        { name: "🏠 Home", href: "/Home", id: "#Home" },
        { name: "👤 About", href: "/About", id: "#About" },
        { name: "📁 Projects", href: "/Projects", id: "#Projects" },
        { name: "📖 Guestbook", href: "/Guestbook", id: "#Guestbook" },
        { name: "📧 Contact", href: "/Contact", id: "#Contact" },
    ];


    //Button map
    const taskbarButtons = [
        {
            id: "start",
            icon: <ImWindows className="text-xl text-blue-500" />,
            text: "Start",
            action: handleStartClick,
            colour: "#E2B84B"
        },

    ];



    const taskbarItems = [
        {
            id: "theme",
            text: "Theme",
        },

        {
            id: "funStuff",
            text: "Fun Stuff",
        },

        {
            id: "secretFolder",
            text: "Secret Folder",
        },

        {
            id: "terminal",
            text: "Terminal",
        },

        {
            id: "aboutTanOs",
            text: "About TanOs",
        },
    ]


    return (
        <>



            <div
                className="fixed bottom-0 left-0 w-full h-12 bg-[#084497] border-t-2 border-t-blue-400 border-white flex items-center px-[3%]">

                <div className="relative flex items-center justify-between w-full">


                    <div className="flex flex-row gap-4">

                        {taskbarButtons.map((button) => (

                            <button key={button.id}

                                onClick={button.action}

                                style={{ backgroundColor: button.colour }}

                                className="px-3 py-[6px] border-2 border-t-white border-l-white border-r-gray-700 border-b-gray-700 
                            active:border-t-gray-700 active:border-l-gray-700 active:border-r-white active:border-b-white 
                             flex flex-row items-center gap-2 text-black cursor-pointer">

                                {button.icon}

                                {button.text}

                            </button>


                        ))}


                    </div>

                    <TaskbarButtons />
                    <TaskbarButtons2 />
                    <TaskbarEndButtons />



                    {/* Start Menu */}
                    {startOpen && (

                        <div ref={startRef}
                            className={` absolute bottom-12 w-75 bg-[#071d3b]/95 h-70 flex flex-col gap-5
                            border-2 border-t-white border-l-white border-r-gray-700 border-b-gray-700 ${pixeloid.className}`}>


                            <div className="flex flex-row">
                                <div className="bg-blue-400 w-[70px] p-3 h-70 flex items-center justify-center overflow-hidden">
                                    <div className="flex flex-col items-center gap-1 rotate-90 whitespace-nowrap">
                                        <h3 className="text-[14px] font-bold text-[#f3c44d] uppercase">
                                            TanLifeTab
                                        </h3>

                                        <p className="text-[12px] text-white">
                                            My little corner on the web!
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col border-2 border-r-black">

                                    {/* Menu Items */}
                                    {links.map((links) => (

                                        <div key={links.name}
                                            className="inline-block border-b-2 w-auto border-b-[#c0c0c0]">

                                            <Link onClick={handleButtonClick}

                                                href={links.href}

                                                className="flex h-[35px] w-[120px] items-center 
                                                text-center text-white font-bold text-[12px] border-2 border-t-white border-l-white border-r-gray-700 border-b-gray-700 
                            active:border-t-gray-700 active:border-l-gray-700 active:border-r-white active:border-b-white 
                             flex flex-row items-center hover:bg-[#7aaaed] hover:border-[#BFD9FF] cursor-pointer">

                                                {links.name}

                                            </Link>

                                        </div>


                                    ))}

                                </div>


                                <div className="flex flex-col bg-[#c0c0c0] w-full">

                                    {taskbarItems.map((items) => (

                                        <button key={items.id}

                                            onClick={handleButtonClick}

                                            className="px-2 py-4 text-[10px] border-2 border-t-white border-l-white border-r-gray-700 border-b-gray-700 
                            active:border-t-gray-700 active:border-l-gray-700 active:border-r-white active:border-b-white 
                             flex flex-row items-center gap-2 text-black cursor-pointer">

                                            {items.text}

                                        </button>

                                    ))}

                                    <button className="border-2 border-t-white border-l-white border-r-gray-700 border-b-gray-700 
                            active:border-t-gray-700 active:border-l-gray-700 active:border-r-white active:border-b-white 
                             flex flex-row items-center">
                                        Restart
                                    </button>

                                </div>



                            </div>


                        </div>



                    )}


                </div>



            </div >

            <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
        </>
    );
}