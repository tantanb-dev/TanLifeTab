'use client';

import { useState, useEffect, useRef, type ReactNode } from "react"
import Snake from "./snake";

import { pixeloid } from "@/lib/fonts"


interface PopupItem {
    id: string;
    cornerL: string;
    roof: string;
    cornerR: string;
    char: string;
    wall: string;
    ground: string;
}

const FUNSTUFF_ITEMS: PopupItem[] = [
    {
        id: "snake",
        cornerL: "[",
        roof: "===============",
        cornerR: "]",
        wall: "|",
        char: " • 0^0=======~ ",
        ground: "===============",
    },
    // FIX 1: Added a Sudoku item so the logic works
    {
        id: "soduku",
        cornerL: "[",
        roof: "===============",
        cornerR: "]",
        wall: "|",
        char: "| 9 | 8 | 7 |",
        ground: "===============",
    }
]

export default function FunStuff() {
    const [activePopup, setActivePopup] = useState<string | null>(null)
    const [snakeOpen, setSnakeOpen] = useState(false)

    const clickSound = useRef<HTMLAudioElement>(null)
    const snakeRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        function handleOutsideClick(e: MouseEvent) {
            const target = e.target as Node

            if (snakeRef.current && !snakeRef.current.contains(target)) {
                setSnakeOpen(false)
            }
        }

        document.addEventListener("mousedown", handleOutsideClick)
        return () => document.removeEventListener("mousedown", handleOutsideClick)
    }, [])

    const playClick = () => {
        if (!clickSound.current) return
        clickSound.current.currentTime = 0
        void clickSound.current.play()
    }

    const handleOpenClick = (id: string) => {
        playClick()

        if (id === "snake") {
            setSnakeOpen((open) => !open)
            setActivePopup("snake")
        } else {
            setSnakeOpen(false)
            setActivePopup((prev) => (prev === id ? null : id))
        }
    }

    return (
        <>
            <div className="grid grid-cols-[repeat(2,5rem)] auto-rows-20 gap-10 px-3.25 w-full h-32 py-5 text-[12px] text-green-200 overflow-y-scroll scrollbar-none overflow-x-hidden">
                {/* Snake */}
                <div className="flex flex-col gap-1 w-full">
                    <div
                        onClick={() => handleOpenClick("snake")}
                        className="bg-[#071d3b] border border-blue-500 rounded-lg h-25 w-25 transition-transform duration-500 hover:-translate-y-1 cursor-pointer"
                    >
                        <div className="text-center leading-tight w-full h-full border-3 border-[#11386d] rounded-lg py-1">
                            <div className="flex flex-row justify-between">
                                <span className="text-green-200">[</span>
                                ===============
                                <span className="text-green-200">]</span>
                            </div>
                            <div className="flex flex-row justify-between">
                                <span className="text-green-200">|</span>
                                <span className="text-green-200">|</span>
                            </div>
                            <div className="flex flex-row justify-between">
                                <span className="text-green-200">|</span>
                                • 0^0=======~
                                <span className="text-green-200">|</span>
                            </div>
                            <div className="flex flex-row justify-between">
                                <span className="text-green-200">|</span>
                                <span className="text-green-200">|</span>
                            </div>
                            <div className="flex flex-row justify-between">
                                <span className="text-green-200">[</span>
                                ===============
                                <span className="text-green-200">]</span>
                            </div>
                        </div>
                    </div>
                    <p className="text-xs text-blue-400 text-center w-25">• Snake</p>
                </div>



                {/* Sudoku */}
                <div className="flex flex-col gap-1 w-full">
                    <div
                        onClick={() => handleOpenClick("sudoku")}
                        className="bg-[#071d3b] border border-blue-500 rounded-lg h-25 w-25 transition-transform duration-500 hover:-translate-y-1 cursor-pointer"
                    >
                        <div className="text-center leading-tight w-full h-full border-3 border-[#11386d] rounded-lg p-1">
                            <div className="flex flex-row justify-between">
                                <span className="text-green-200">|</span>
                                =+===+===+===+=
                                <span className="text-green-200">|</span>
                            </div>
                            <div className="flex flex-row justify-between">
                                <span className="text-green-200">|</span>
                                <span>9 || 8 || 7</span>
                                <span className="text-green-200">|</span>
                            </div>
                            <div className="flex flex-row justify-between">
                                <span className="text-green-200">|</span>
                                =+===+===+===+=
                                <span className="text-green-200">|</span>
                            </div>
                            <div className="flex flex-row justify-between">
                                <span className="text-green-200">|</span>
                                <span>6 | 5 | 4</span>
                                <span className="text-green-200">|</span>
                            </div>
                            <div className="flex flex-row justify-between">
                                <span className="text-green-200">|</span>
                                =+===+===+===+=
                                <span className="text-green-200">|</span>
                            </div>
                        </div>
                    </div>
                    <p className="text-xs text-blue-400 text-center w-25">• Sudoku</p>
                </div>

                {/* Flashcard */}
                <div
                    onClick={() => handleOpenClick("flashcard")}
                    className="bg-[#071d3bbc] border border-green-500 rounded-lg h-25 w-25 flex flex-col items-center justify-center hover:bg-[#0a2a4b] transition-colors cursor-pointer"
                >
                    <p>• Flashcard</p>
                </div>

                {/* Pixel Art */}
                <div
                    onClick={() => handleOpenClick("pixelArt")}
                    className="bg-[#071d3bbc] border border-green-500 rounded-lg h-25 w-25 flex flex-col items-center justify-center hover:bg-[#0a2a4b] transition-colors cursor-pointer"
                >
                    <p>• Pixel Art</p>
                </div>
            </div>

            {snakeOpen && (
                <div
                    ref={snakeRef}
                    className={`fixed bottom-20 left-30 w-80 h-55 bg-[#071d3b] border-2 border-blue-400 rounded-lg shadow-2xl z-50 overflow-hidden ${pixeloid.className}`}
                >
                    <Snake />
                </div>
            )}

            <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
        </>
    )
}