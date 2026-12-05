'use client'

{/* --------------------------------- Imports -------------------------------- */}
import { useState, useEffect, useRef } from "react";
import { VT323 } from "next/font/google";

import Navbar1 from "@/components/Layout/navbar1";
import Taskbar from "@/components/Layout/Taskbar";

import HomeSection from "@/components/Pages/HomePage/page";
import AboutSection from "@/components/Pages/AboutPage/page";
import ProjectsSection from "@/components/Pages/ProjectsPage/page";
import GuestbookSection from "@/components/Pages/GuestbookPage/page";
import ContactSection from "@/components/Pages/ContactPage/page";

{/* ---------------------------------- Fonts --------------------------------- */}
const vt323 = VT323({
    subsets: ["latin"],
    weight: "400",
});


export default function Home() {

    {/* ---------------------------------- State --------------------------------- */}
    // Tracks which section is currently in view.
    const [activeSection, setActiveSection] = useState("Home");

    // Controls whether the Taskbar is open.
    const [startOpen, setStartOpen] = useState(false);

    {/* ------------------------------- Scroll Spy ------------------------------- */}
    // Detects which section is on screen and updates activeSection.
    useEffect(() => {
        const sections =
            document.querySelectorAll("section");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id)
                    }
                });
            },
            { threshold: 0.5 }
        );

        sections.forEach((section) =>
            observer.observe(section));

        return () => observer.disconnect();
    }, []);



    {/* --------------------------------- Sounds --------------------------------- */}
    // Reference to the click sound.
    const clickSound = useRef<HTMLAudioElement>(null)

    // Plays the standard mouse click sound.
    const playClick = () => {
        if (!clickSound.current) return
        clickSound.current.currentTime = 0
        clickSound.current.play()
    }

    {/* -------------------------------- Handlers -------------------------------- */}
    const handleClick = () => {
        playClick()
    }

    // Opens and closes the Taskbar.
    const handleStartClick = () => {
        playClick();
        setStartOpen((prev) => !prev);
    };

    {/* --------------------------- Outside Click Detection -------------------------- */}
    // Dropdown/up Start Menu
    const startRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleOutsideClick(e: MouseEvent) {
            const target = e.target as Node;
            if (
                startRef.current &&
                !startRef.current.contains(target)
            ) {
                setStartOpen(false);
            }
        }

        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, []);



    return (
        <>

            {/* ------------------------------- NAVBAR ------------------------------- */}
            <Navbar1 activeSection={activeSection} />
            {/* ------------------------------------ End ----------------------------------- */}


            {/* ------------------------------ PAGE SECTIONS ----------------------------- */}
            <section id="Home"> <HomeSection /> </section>
            <section id="About"> <AboutSection /> </section>
            <section id="Projects"> <ProjectsSection /> </section>
            <section id="Guestbook"> <GuestbookSection /> </section>
            <section id="Contact"> <ContactSection /> </section>
            {/* ------------------------------------ End ----------------------------------- */}


            {/* ---------------------------- TASKBAR TOGGLE ---------------------------- */}
            {/* Toggle Arrow Button */}
            {/* left-1/2: Moves the left edge of the Taskbar to the center of the screen.
                translate-x-1/2: Moves the Taskbar back by half its own width, centering it perfectly.
                max-w-4xl: Ensures it doesn't get too wide on huge screens. */}
            <div
                onClick={handleStartClick}
                className={`text-[#0b043e] text-2xl fixed bottom-1 left-1/2 -translate-x-1/2 cursor-pointer  
                transition-all duration-300 ease-in-out transform hover:scale-110 animate-float
                ${startOpen ? 'bottom-13' : 'bottom-1'}`} >

                {startOpen ? <i className="hn hn-angle-down"></i> : <i className="hn hn-angle-up"></i>}

            </div>
            {/* ------------------------------------ End ----------------------------------- */}


            {/* -------------------------------- TASKBAR ------------------------------- */}
            {/* Taskbar Container */}
            {startOpen && (
                <div ref={startRef}>
                    <Taskbar
                        className={`fixed bottom-2 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl rounded-xl h-12 bg-blue-300 border border-blue-400 
                        transition-all duration-300 ease-in-out
                        ${startOpen ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-full opacity-0 pointer-events-none'}`}
                    />
                </div>
            )}
            {/* ------------------------------------ End ----------------------------------- */}


            {/* ----------------------------- Sound Effects ---------------------------- */}
            {/* Click Sound */}
            <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
            {/* ------------------------------------ End ----------------------------------- */}

        </>
    );
}