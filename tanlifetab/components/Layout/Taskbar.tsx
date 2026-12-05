'use client'

/* --------------------------------- Imports -------------------------------- */
import { useState, useEffect, useRef, type ReactNode } from "react"
import Link from "next/link"
import Image from "next/image"
import { pixeloid } from "@/lib/fonts"
import '@hackernoon/pixel-icon-library/fonts/iconfont.css'

/* --------------------------------- UI Imports -------------------------------- */
import TaskbarButtons from "@/components/Layout/TaskbarButtons"
import TaskbarButtons2 from "@/components/Layout/TaskbarButtons2"
import TaskbarEndButtons from "@/components/Layout/TaskbarEndButtons"
import Terminal from "../StartMenuItems/terminal"

/* ---------------------------------- Icons --------------------------------- */
import { ImWindows } from "react-icons/im"
import { MdArrowBack, MdDarkMode, MdLightMode, MdOutlineDelete } from "react-icons/md"
import { IoPower, IoSettingsOutline, IoInformationCircle } from "react-icons/io5"
import { FaHome } from "react-icons/fa"
import { GrContactInfo } from "react-icons/gr"
import { AiOutlineFolderOpen } from "react-icons/ai"
import { FaRegAddressBook } from "react-icons/fa6"
import { MdOutlineContactMail } from "react-icons/md"
import { FaTerminal } from "react-icons/fa"
import { BsArrowRightCircle } from "react-icons/bs"
import { RiTerminalBoxLine } from "react-icons/ri"
import { PiFolderLockFill } from "react-icons/pi"
import { CgGames } from "react-icons/cg"

/* ------------------------------- Interfaces ------------------------------- */
interface TaskbarProps {
    className: string
}

interface PopupItem {
    id: string
    text: string
    icon: ReactNode
    color: string
    context: string
    button: ReactNode
    content: ReactNode
}

/* ------------------------------ Static Data ------------------------------- */
const LINKS = [
    { name: "Home", icon: <FaHome className="text-red-400" />, href: "/Home", id: "#Home" },
    { name: "About", icon: <GrContactInfo className="text-blue-500" />, href: "/About", id: "#About" },
    { name: "Projects", icon: <AiOutlineFolderOpen className="text-yellow-400" />, href: "/Projects", id: "#Projects" },
    { name: "Guestbook", icon: <FaRegAddressBook className="text-green-500" />, href: "/Guestbook", id: "#Guestbook" },
    { name: "Contact", icon: <MdOutlineContactMail className="text-brown-800" />, href: "/Contact", id: "#Contact" },
]

const TASKBAR_ITEMS: PopupItem[] = [
    {
        id: "theme",
        text: "Theme",
        icon: <MdLightMode className="text-yellow-300" />,
        color: "text-yellow-400",
        context: "Toggle your system theme to match your mood. Dark mode is best for late-night coding.",
        button: "",
        content: ""
    },
    {
        id: "funStuff",
        text: "Fun Stuff",
        icon: <CgGames className="text-blue-500"/>,
        color: "text-green-400",
        context: "Here you will find pixel art, mini-games, and other digital treasures.",
        button: <BsArrowRightCircle />,
        content: ""
    },
    {
        id: "secretFolder",
        text: "Secret Folder",
        icon: <PiFolderLockFill className="text-yellow-400" />,
        color: "text-red-400",
        context: "Access denied! This folder is for the eyes of the Dreamer only.",
        button: <BsArrowRightCircle />,
        content: ""
    },
    {
        id: "terminal",
        text: "Terminal",
        icon: <FaTerminal className="text-green-500" />,
        color: "text-blue-400",
        context: "System ready. Type 'help' to see available commands.",
        button: <RiTerminalBoxLine />,
        content: <Terminal />
    },
    {
        id: "aboutTanOs",
        text: "About TanOs",
        icon: <IoInformationCircle className="text-blue-500" />,
        color: "text-purple-400",
        context: "TanOs v1.0 - Built with Next.js and a lot of love.",
        button: "",
        content: ""
    },
]

const taskbarMode = [
    { id: "theme", icon: <MdLightMode />, iconDark: <MdDarkMode /> },
]

/* ---------------------------------- Component ------------------------------- */
export default function Taskbar({ className }: TaskbarProps) {
    const [isDarkMode, setIsDarkMode] = useState(false)
    const [startOpen, setStartOpen] = useState(false)
    const [activePopup, setActivePopup] = useState<string | null>(null)
    const [funStuffOpen, setFunStuffOpen] = useState(false)
    const [terminalOpen, setTerminalOpen] = useState(false)

    const clickSound = useRef<HTMLAudioElement>(null)
    const startRef = useRef<HTMLDivElement>(null)
    const popupRef = useRef<HTMLDivElement>(null)
    const funStuffRef = useRef<HTMLDivElement>(null)
    const terminalRef = useRef<HTMLDivElement>(null)

    /* --------------------------------- Handlers --------------------------------- */
    const playClick = () => {
        if (!clickSound.current) return
        clickSound.current.currentTime = 0
        clickSound.current.play()
    }

    const handleSwitchClick = () => {
        playClick()
        setIsDarkMode((prev) => !prev)
    }

    const handleStartClick = () => {
        playClick()
        setStartOpen((prev) => !prev)
        setActivePopup(null)
        setFunStuffOpen(false)
        setTerminalOpen(false)
    }

      const handlePopupClick = (id: string) => {
        playClick()
        setActivePopup((prev) => (prev === id ? null : id))
        setStartOpen(false)
    }

    
    // Main logic for clicking items in the Start Menu
    const handleOpenClick = (id: string) => {
        playClick()
        setStartOpen(false)
        
        if (id === "funStuff") {
            setActivePopup(null) // Close main popup
            setFunStuffOpen(true) // Open sub-menu
        } else {
            setFunStuffOpen(false) // Close sub-menu if open
            setActivePopup((prev) => (prev === id ? null : id)) // Toggle main popup
        };

        if (id === "terminal"){
            setActivePopup(null)
            setTerminalOpen(true)
        } else {
            setTerminalOpen(false)
            setActivePopup((prev) => (prev === id ? null : id))
        }
    }

    // Logic for the "Back" arrow in the Fun Stuff menu
    const handleBackClick = (e: React.MouseEvent) => {
        e.stopPropagation() // Prevent closing the menu
        playClick()
        setFunStuffOpen(false)
        setActivePopup("funStuff")
    }

    /* --------------------------------- Effects --------------------------------- */
    useEffect(() => {
        function handleOutsideClick(e: MouseEvent) {
            const target = e.target as Node

            // Close Start Menu
            if (startRef.current && !startRef.current.contains(target)) {
                setStartOpen(false)
            }
            // Close Main Popup
            if (popupRef.current && !popupRef.current.contains(target)) {
                setActivePopup(null)
            }
            // Close Fun Stuff Menu
            if (funStuffRef.current && !funStuffRef.current.contains(target)) {
                setFunStuffOpen(false)
            }
        }
        document.addEventListener("mousedown", handleOutsideClick)
        return () => document.removeEventListener("mousedown", handleOutsideClick)
    }, [])

    return (
        <>
            <div className={`flex items-center px-[3%] z-50 ${className}`}>
                <div className="relative flex items-center justify-between w-full">

                    {/* ========================= LEFT: START BUTTON ========================= */}
                    <div className="flex flex-row gap-4">
                        <button
                            onClick={handleStartClick}
                            style={{ backgroundColor: "#E2B84B" }}
                            className="px-3 h-8 rounded-md rounded-xs border-2 border-t-white border-l-white border-r-gray-700 border-b-gray-700 
                            active:border-t-gray-700 active:border-l-gray-700 active:border-r-white active:border-b-white 
                            flex flex-row items-center gap-2 text-black cursor-pointer shadow-md">
                            <ImWindows className="text-xl text-blue-500" />
                            Start
                        </button>
                    </div>

                    {/* ========================= START MENU ========================= */}
                    {startOpen && (
                        <div ref={startRef} className={`absolute bottom-12 left-0 w-75 h-100 bg-[#071d3b]/95 border-2 border-blue-400 overflow-hidden flex flex-col gap-4 p-4 rounded-lg shadow-2xl ${pixeloid.className}`}>
                            <div className="flex flex-col w-full items-center justify-center bg-blue-600/50 p-3 rounded-md border border-blue-500">
                                <div className="w-16 h-16 rounded-full bg-[#102A43] border-2 border-blue-300 overflow-hidden mb-2 shadow-inner relative">
                                    <Image src="/Images/tanlifetab-profile.png" alt="Profile" fill sizes="64px" className="absolute" />
                                </div>
                                <h3 className="text-[14px] font-bold text-[#f3c44d] uppercase">TanTan B</h3>
                                <p className="text-[10px] text-blue-100 text-center">My Little corner on the web!</p>
                            </div>

                            <div className="flex flex-row gap-5 h-full">
                                <div className="flex flex-col gap-3 w-12 h-40 bg-[#05162e] rounded-b-md rounded-t-2xl border border-blue-800 items-center py-3 mt-15">
                                    <IoSettingsOutline className="text-lg text-blue-300 hover:text-white cursor-pointer" onClick={handleSwitchClick} />
                                    {taskbarMode.map((mode) => (
                                        <button key={mode.id} className="p-1 text-lg flex items-center justify-center text-[#E2B84B] outline-none cursor-pointer hover:bg-blue-700 rounded" onClick={handleSwitchClick}>
                                            {isDarkMode ? mode.icon : mode.iconDark}
                                        </button>
                                    ))}
                                    <Link href="/" className="bg-none">
                                        <IoPower className="text-lg text-red-400 hover:text-red-300 cursor-pointer mt-auto" />
                                    </Link>
                                </div>

                                <div className="flex flex-col w-full gap-4 overflow-y-auto pr-1 scrollbar-none py-2 h-60">
                                    <div className="flex flex-col">
                                        <h4 className="text-[#f3c44d] text-xs font-bold mb-2 pl-1">Pages</h4>
                                        {LINKS.map((link) => (
                                            <Link key={link.name} onClick={playClick} href={link.href} className="flex items-center gap-2 px-2 py-1.5 text-[12px] text-white hover:bg-blue-700 rounded cursor-pointer transition-colors border border-transparent hover:border-blue-400">
                                                {link.icon} {link.name}
                                            </Link>
                                        ))}
                                    </div>

                                    <div className="flex flex-col">
                                        <h4 className="text-[#f3c44d] text-xs font-bold mb-2 pl-1">System</h4>
                                        {TASKBAR_ITEMS.map((item) => (
                                            <button key={item.id} onClick={() => handlePopupClick(item.id)} className="flex items-center gap-2 px-2 py-1.5 text-[12px] text-white hover:bg-blue-700 rounded cursor-pointer transition-colors border border-transparent hover:border-blue-400 text-left">
                                                {item.icon} {item.text}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ========================= CENTER: TASKBAR BUTTONS ========================= */}
                    <div className="flex-1 flex justify-around">
                        <TaskbarButtons />
                        <TaskbarButtons2 />
                    </div>

                    {/* ========================= RIGHT: END BUTTONS ========================= */}
                    <TaskbarEndButtons />
                </div>
            </div>

            {/* ========================= MAIN POPUP ========================= */}
            {/* Only show if activePopup is set AND funStuffOpen is false */}
            {activePopup && !funStuffOpen && (
                <div ref={popupRef} className={`fixed bottom-20 left-30 w-72 h-35 bg-[#071d3b] border-2 border-blue-400 rounded-lg shadow-2xl p-4 z-50 ${pixeloid.className}`}>
                    <div className="flex items-center justify-between mb-3 border-b border-dashed border-blue-500 pb-2">
                        <div className="flex items-center gap-2">
                            <span className={`text-lg ${TASKBAR_ITEMS.find(i => i.id === activePopup)?.color || "text-blue-400"}`}>
                                {TASKBAR_ITEMS.find(i => i.id === activePopup)?.icon}
                            </span>
                            <h3 className="text-sm font-bold text-white">
                                {TASKBAR_ITEMS.find(i => i.id === activePopup)?.text}
                            </h3>
                        </div>
                        <button onClick={() => setActivePopup(null)} className="text-red-400 hover:text-red-300">
                            <MdOutlineDelete />
                        </button>
                    </div>
                    <p className="text-[12px] text-blue-100 leading-5">
                        {TASKBAR_ITEMS.find(i => i.id === activePopup)?.context}
                    </p>
                    <button onClick={() => activePopup && handleOpenClick(activePopup)} className="text-base ml-[95%] cursor-pointer" title="Open">
                        {TASKBAR_ITEMS.find(i => i.id === activePopup)?.button}
                    </button>
                </div>
            )}

            {/* ========================= FUN STUFF POPUP ========================= */}
            {funStuffOpen && (
                <div ref={funStuffRef} className={`fixed bottom-20 left-30 w-72 h-48 bg-[#071d3b] border-2 border-green-400 rounded-lg shadow-2xl p-4 z-50 ${pixeloid.className}`}>
                    <div className="flex items-center justify-between mb-3 border-b border-dashed border-green-500 pb-2">
                        <div className="flex items-center gap-2">
                            <CgGames className="text-green-400 text-lg" />
                            <h3 className="text-sm font-bold text-white">Fun Stuff</h3>
                        </div>
                        <button onClick={handleBackClick} className="text-blue-400 hover:text-white">
                            <MdArrowBack />
                        </button>
                    </div>
                    <div className="flex flex-col gap-2 text-[12px] text-green-200">
                        <p>• Pixel Art Creator</p>
                        <p>• Snake Game</p>
                        <p>• Music Player</p>
                    </div>
                </div>
            )}



            {/* ========================= Terminal POPUP ========================= */}
            {terminalOpen && (
                <div ref={terminalRef} className={`fixed bottom-20 left-30 shadow-2xl p-4 z-50 ${pixeloid.className}`}>
                    <Terminal
                        theme={isDarkMode ? "dark" : "light"}
                        onSetTheme={(theme) => setIsDarkMode(theme === "dark")}
                        onExit={() => setTerminalOpen(false)}
                    />
                </div>
            )}



            {/* ========================= AUDIO ========================= */}
            <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
        </>
    )
}

