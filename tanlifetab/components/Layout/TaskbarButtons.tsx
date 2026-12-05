/* eslint-disable react-hooks/refs */
'use client'

/* --------------------------------- Imports -------------------------------- */
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"

import { pixeloid } from "@/lib/fonts"
import '@hackernoon/pixel-icon-library/fonts/iconfont.css'

/* ---------------------------------- Icons --------------------------------- */
import { FaUnlockAlt } from "react-icons/fa"
import { MdTask } from "react-icons/md";
import { FaRegCircle, FaRegCheckCircle } from "react-icons/fa"
import { TiDeleteOutline } from "react-icons/ti"
import { BsSubstack } from "react-icons/bs"

/* ---------------------------------- Types --------------------------------- */
interface Task {
    id: number
    name: string
    completed: boolean
}

interface Unlock {
    id: number
    message: string
    timestamp: number
}

/* ---------------------------------- Component ------------------------------- */
export default function TaskbarButtons() {

    /* ------------------------------- Sounds ------------------------------- */
    const clickSound = useRef<HTMLAudioElement>(null)
    const achievementSound = useRef<HTMLAudioElement>(null)

    const playClick = () => {
        if (!clickSound.current) return
        clickSound.current.currentTime = 0
        clickSound.current.play()
    }

    const playAchievement = () => {
        if (!achievementSound.current) return
        achievementSound.current.currentTime = 0
        achievementSound.current.play()
    }


    /* ------------------------------- Time Spent ------------------------------- */
    const [timeSpent, setTimeSpent] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => setTimeSpent(prev => prev + 1), 1000)
        return () => clearInterval(interval)
    }, [])

    const formattedTime = `${String(Math.floor(timeSpent / 60)).padStart(2, '0')}:${String(timeSpent % 60).padStart(2, '0')}`



    /* ------------------------------- Menus State ------------------------------- */
    const [statsOpen, setStatsOpen] = useState(false)
    const [notesOpen, setNotesOpen] = useState(false)
    const [linksOpen, setLinksOpen] = useState(false)

    const statsRef = useRef<HTMLDivElement>(null)
    const notesRef = useRef<HTMLDivElement>(null)
    const linksRef = useRef<HTMLDivElement>(null)

    const toggleStats = () => { playClick(); setStatsOpen(prev => !prev) }
    const toggleNotes = () => { playClick(); setNotesOpen(prev => !prev) }
    const toggleLinks = () => { playClick(); setLinksOpen(prev => !prev) }


    /* ------------------------------- Tasks & Achievements ------------------------------- */
    const [tasks, setTasks] = useState<Task[]>([
        { id: 1, name: "Browse Site", completed: false },
        { id: 2, name: "Play with cat", completed: false },
        { id: 3, name: "Play a song", completed: false },
        { id: 4, name: "Find secret items", completed: false },
        { id: 5, name: "Sign the Guestbook", completed: false },
    ])

    const [unlocks, setUnlocks] = useState<Unlock[]>([])

    const handleAchievement = (id: number) => {
        setTasks(prev => prev.map(task => {
            if (task.id === id) {
                const newStatus = !task.completed
                // If marking as completed, trigger achievement
                if (newStatus) {
                    playAchievement()
                    setUnlocks(prev => [...prev, {
                        id: Date.now(),
                        message: `Achievement Unlocked: ${task.name}`,
                        timestamp: Date.now()
                    }])
                }
                return { ...task, completed: newStatus }
            }
            return task
        }))
    }

    /* ------------------------------- Outside Click Detection ------------------------------- */
    useEffect(() => {
        function handleOutsideClick(e: MouseEvent) {
            const target = e.target as Node
            if (statsRef.current && !statsRef.current.contains(target)) setStatsOpen(false)
            if (notesRef.current && !notesRef.current.contains(target)) setNotesOpen(false)
            if (linksRef.current && !linksRef.current.contains(target)) setLinksOpen(false)
        }
        document.addEventListener("mousedown", handleOutsideClick)
        return () => document.removeEventListener("mousedown", handleOutsideClick)
    }, [])


    /* ------------------------------- Taskbar Buttons ------------------------------- */
    const taskbarButtons = [
        { id: "Stats", icon: <i className="text-xl hn hn-credit-card" title="System Stats"></i>, action: toggleStats },
        { id: "Notes", icon: <MdTask className="text-[16px]" title="Tasks" />, action: toggleNotes },
        { id: "Links", icon: <i className="text-[16px] hn hn-external-link-solid" title="Links"></i>, action: toggleLinks }
    ]

    const completedCount = tasks.filter(t => t.completed).length
    const progressPercent = Math.round((completedCount / tasks.length) * 100)

    return (
        <>
            {/* ========================= TASKBAR BUTTONS ========================= */}
            <div className="flex flex-row items-center gap-[15%]">
                <div className="flex flex-row items-center h-8 w-auto rounded-[5px] bg-[#4c63fa] border border-white">
                    {taskbarButtons.map((button) => (
                        <button key={button.id} onClick={button.action}
                            className="flex flex-row items-center text-black border border-t-0 border-l-white border-r-gray-700 border-b-0
                            active:border-t-0 active:border-l-gray-700 active:border-r-white active:border-b-0 h-8 px-6 rounded-[5px] cursor-pointer">
                            {button.icon}
                        </button>
                    ))}
                </div>
            </div>


            {/* ========================= STATS MENU ========================= */}
            {statsOpen && (
                <div ref={statsRef} className={`absolute bottom-12 w-72 h-56 bg-[#071d3b]/95 flex flex-col gap-2 left-1/2 -translate-x-1/2 ml-[-27%] px-3 py-2 rounded-[5px] ${pixeloid.className}`}>

                    {/* -------------------------------- Title bar ------------------------------- */}
                    <div className="flex justify-between items-center border-b border-[#ffffff] border-dashed pb-2">
                        <span className="text-[12px] font-bold">⚙ System Stats</span>
                        <span
                            onClick={playClick}
                            className="cursor-pointer text-blue-400 hover:text-white">
                            <TiDeleteOutline />
                        </span>
                    </div>

                    {/* ------------------------------ Stats content ----------------------------- */}
                    <div className="flex flex-col gap-2 text-[10px] text-[#d0d0d0] mt-1">
                        <div className="flex justify-between">
                            <span>Visitor #:</span>
                            <span className="text-yellow-300">visitorCount</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Time on site:</span>
                            <span>{formattedTime}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Tasks complete:</span>
                            <span>{completedCount} / {tasks.length}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Progress:</span>
                            <span className="text-green-300">{progressPercent}%</span>
                        </div>

                        {/* Progress bar */}
                        <div className="w-full h-2 bg-[#000000] rounded-[10px] mt-1 overflow-hidden">
                            <div
                                className="h-full bg-[#4c63fa] transition-all duration-300 rounded-[10px]"
                                style={{ width: `${progressPercent}%` }}
                            ></div>
                        </div>

                        <div className="flex justify-between mt-1">
                            <span>Browser:</span>
                            <span>NeoChrome 9.2</span>
                        </div>
                        <div className="flex justify-between">
                            <span>System:</span>
                            <span>TanOS v1.0</span>
                        </div>
                    </div>

                </div>
            )
         }
         

            {/* ========================= TASKS MENU ========================= */}
            {
                notesOpen && (
                    <div ref={notesRef} className={`absolute bottom-12 w-75 h-70 bg-[#071d3b]/95 flex flex-col gap-2 left-1/2 -translate-x-1/2 ml-[-23%] rounded-[5px] ${pixeloid.className}`}>
                        {/* --------------------------------- Header --------------------------------- */}
                        <div className="flex flex-row justify-between py-3 border-b border-[#ffffff] border-dashed">
                            <span className="flex flex-row text-sm gap-1 items-center justify-center bg-[#000000] w-20 h-8 rounded-[20px] text-[12px] mx-2 shrink-0">
                                <MdTask /><h3 className="text-center text-[12px]">Tasks</h3>
                            </span>
                            <span onClick={toggleNotes} className="flex flex-row items-center justify-center text-blue-500 py-2.5 h-6 w-6 rounded-full text-xl mx-3 cursor-pointer"><TiDeleteOutline /></span>
                        </div>

                        {/* --------------------------------- Content --------------------------------- */}
                        <div className="flex flex-col gap-2 p-2">
                            {tasks.map((task) => (
                                <div key={task.id} className="flex flex-col text-[10px] items-center">
                                    <span className="flex flex-row gap-2 items-center pl-4 bg-[#000000] w-50 h-8 rounded-[20px]">
                                        <span className="cursor-pointer" onClick={() => handleAchievement(task.id)}>
                                            {task.completed ? <FaRegCheckCircle className="text-green-400 text-sm" /> : <FaRegCircle />}
                                        </span>
                                        {task.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )
            }

            {/* ========================= LINKS MENU ========================= */}
            {
                linksOpen && (
                    <div ref={linksRef} className={`absolute bottom-12 w-85 h-12 bg-[#071d3b]/95 flex flex-row gap-3 items-center left-1/2 -translate-x-1/2 ml-[-15%] rounded-[10px] pl-2
                    overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden ${pixeloid.className}`}>
                        <span onClick={toggleLinks} className="bg-[#000000] text-center py-2.5 h-8 w-8 rounded-full text-[12px] shrink-0 cursor-pointer">
                            <i className="hn hn-link-solid"></i>
                        </span>
                        {/* Pinterest Link */}
                        <Link href="#" className="flex flex-row gap-2 items-center justify-center bg-[#000000] w-30 h-8 rounded-[20px] text-[12px] shrink-0">
                            <Image src="/Icons/pinterest.svg" alt="pinterest" width={12} height={12} className="bg-[#f5d60d] w-3 h-3 rounded-full" />
                            <p>iam.shy</p>
                        </Link>

                        {/* Github Link */}
                        <Link href="#" className="flex flex-row gap-2 items-center justify-center bg-[#000000] w-30 h-8 rounded-[20px] text-[12px] shrink-0">
                            <Image src="/Icons/github.svg" alt="github" width={12} height={12} className="bg-[#0d4ff5] w-3 h-3 rounded-full" />
                            <p>TanTan B</p>
                        </Link>

                        {/* Substack Link */}
                        <Link href="#" className="flex flex-row gap-2 items-center justify-center bg-[#000000] w-30 h-8 rounded-[20px] text-[12px] shrink-0">
                            <BsSubstack className="text-orange-400" />
                            <p>tantanb2</p>
                        </Link>
                    </div>
                )
            }

            {/* ========================= ACHIEVEMENT POPUPS ========================= */}
            {
                unlocks.map((unlock) => (
                    <div key={unlock.id} className={`fixed top-10 right-5 w-64 bg-[#071d3b] border-2 border-yellow-400 rounded-lg shadow-2xl p-3 z-50 flex items-center gap-3 ${pixeloid.className} animate-fade-in`}>
                        <FaUnlockAlt className="text-yellow-400 text-xl" />
                        <p className="text-[12px] text-yellow-300">{unlock.message}</p>
                    </div>
                ))
            }

            {/* ========================= AUDIO ========================= */}
            <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
            <audio ref={achievementSound} src="/audio/SoundEffects/achievementSound.mp3" preload="auto" />
        </>
    )
}