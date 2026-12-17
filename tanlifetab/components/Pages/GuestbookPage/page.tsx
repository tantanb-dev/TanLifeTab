'use client'

// =======================================================
// Imports
// =======================================================
import { useState, useRef, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

import { VT323, Silkscreen, Patrick_Hand } from "next/font/google";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";

import TabButtons from "@/components/Ui/TabButtons";


// =======================================================
// Fonts Configuration
// =======================================================
const vt323 = VT323({
    subsets: ["latin"],
    weight: "400",
});

const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: "400",
});

const patrickHand = Patrick_Hand({
    subsets: ["latin"],
    weight: "400",
});


// =======================================================
// Types & Constants
// =======================================================

type GuestbookEntry = {
    name: string;
    message: string;
    avatar: string;
};

const avatars = [
    "/Images/chrtr-1.png",
    "/Images/chrtr-cat.png",
    "/Images/chrtr-2.png",
    "/Images/chrtr-dog.png",
    "/Images/chrtr-3.png",
    "/Images/chrtr-frog.png",
    "/Images/chrtr-4.png",
    "/Images/chrtr-bird.png",
    "/Images/chrtr-5.png",
    "/Images/chrtr-bee.png",
    "/Images/chrtr-SH.png",
    "/Images/chrtr-butterfly.png",
];


export default function GuestbookSection() {

    // --------------------------------- State & Refs -----------------------------

    // Form State
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [selectedAvatar, setSelectedAvatar] = useState(avatars[0]);
    const [comments, setComments] = useState<GuestbookEntry[]>([]);

    // Audio Ref
    const clickSound = useRef<HTMLAudioElement>(null);


    // --------------------------------- Sound Handling ---------------------------

    // Plays the standard mouse click sound.
    const playClick = () => {
        if (!clickSound.current) return;
        clickSound.current.currentTime = 0;
        clickSound.current.play();
    };


    // --------------------------------- Event Handlers ---------------------------

    // Handles form submission.
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (message.trim() === "") {
            alert("Guestbook not signed!");
            return;
        }

        const entry: GuestbookEntry = {
            name: name.trim() || "Anonymous",
            message,
            avatar: selectedAvatar,
        };

        setComments(prev => [entry, ...prev]);
        setMessage("");
        setName("");
        playClick();
        alert("Guestbook signed! Thank you! :)");
    };

    // Handles the button click for sound. 
    const handleButtonClick = () => {
        playClick();
    };


    // --------------------------------- Main Render ------------------------------

    return (
        <>
            {/* ------------------------------- GUESTBOOK SECTION ---------------------- */}
            <section id="Guestbook" className="w-full h-screen bg-[url('/Images/bg-img.png')] border-b-3 border-dashed border-blue-500 hidden md:block">

                    {/* Header */}
                    <div className="felx flex-col pt-15 mx-[8%] border-b-2 border-blue-300 w-[82vw]">
                        <div className="flex flex-row items-center gap-2">
                            <Image
                                src="/Icons/Guestbook-img.png"
                                alt="Profile"
                                width={43}
                                height={33}
                                className="h-13.25 w-13.25 mx-[1%]"
                            />
                            <h3 className={`text-amber-700 text-5xl font-bold uppercase ${silkscreen.className}`}>
                                Guestbook
                            </h3>
                        </div>
                        <p className={`mx-8 mt-2 text-[#08023a] text-lg tracking-[0.2em] word-[0.5em] ${vt323.className}`}> Leave your mark here by signing the guestbook. </p>
                    </div>

                    <div className="flex flex-row justify-between py-[5%] px-[8%]">

                        {/* Messages Box */}
                        <div className="w-[50vw] h-[40vh] bg-[#a4c9fc] text-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] 
                        overflow-y-scroll [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden border-2 border-[#4D7FC7] rounded-[5px] mt-[4%]">

                            <div className="border-l-2 border-l-[#4D7FC7] m-5">
                                {comments.length === 0 ? (
                                    <p className={`text-center mt-10 ${vt323.className}`}>No messages yet. Be the first to sign!</p>
                                ) : (
                                    comments.map((entry, index) => (
                                        <div key={index} className="flex items-start gap-3 p-3 mt-2">
                                            <Image
                                                src={entry.avatar}
                                                alt={`${entry.name} avatar`}
                                                width={50}
                                                height={50}
                                                className="w-12.5 h-12.5 border-2 border-[#041f4b] object-cover rounded-3xl"
                                            />

                                            <div className={`w-150 px-2 border-b border-dashed border-[#4D7FC7] last:border-b-2 pb-2 text-[#092142] text-[17px] ${patrickHand.className}`}>
                                                <p className="font-bold text-[16px]">{entry.name}</p>
                                                <p className={`font-semibold ${vt323.className}`}>{entry.message}</p>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Input message */}
                        <div className="h-[50vh] w-100 bg-[#b7d8fb] border-[#041f4b] border-2 rounded-sm flex flex-col shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] mt-[-2%]">

                            {/* Tab Header */}
                            <div className="inline-block border w-auto border-[#E2B84B] rounded-xs">
                                <div className="w-full h-7.5 bg-[#E2B84B] flex flex-row items-center text-black border-2 border-[#f8e0a4] border-b-0 border-r-0 rounded-xs justify-between p-2">
                                    <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Sign.txt</h3>
                                    <TabButtons />
                                </div>
                            </div>

                            {/* Content */}
                            <form onSubmit={handleSubmit} className="flex flex-col justify-center p-5 font-bold">

                                {/* Name Input */}
                                <div className="flex flex-row items-center gap-8 text-[#4D7FC7]">
                                    <label>Name :</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Type a username"
                                        className={`w-62.5 h-7.5 border-[#4D7FC7] border-2 rounded-[3px] bg-amber-200 ml-2 my-2.5 p-2 outline-none text-[#4D7FC7] font-normal text-[20px] ${vt323.className}`}
                                    />
                                </div>

                                {/* Message Input */}
                                <div className="flex flex-row gap-2 text-[#4D7FC7]">
                                    <label className="my-2">Message :</label>
                                    <textarea
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        placeholder="Send a kind message"
                                        title="Message"
                                        className={`w-62.5 h-22.5 border-[#4D7FC7] border-2 rounded-[3px] bg-amber-200 ml-2 my-2.5 p-2 outline-none text-[#4D7FC7] font-normal text-[20px] ${vt323.className}`}
                                    />
                                </div>

                                {/* Avatar Selection */}
                                <div className="flex gap-3 flex-row items-center justify-around ml-8 mt-5 p-2 border-l-2 border-l-[#4D7FC7] overflow-x-scroll overflow-y-hidden [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden w-75 h-10">
                                    {avatars.map((avatar) => (
                                        <Image
                                            key={avatar}
                                            src={avatar}
                                            alt="Avatar"
                                            width={50}
                                            height={50}
                                            className={`cursor-pointer h-10 w-10 p-1 object-cover border-2 border-blue-400 rounded-3xl ${selectedAvatar === avatar ? "border-b-[#efc909]" : "border-b-transparent"}`}
                                            onClick={() => setSelectedAvatar(avatar)}
                                        />
                                    ))}
                                </div>

                                {/* Submit Button */}
                                <div className="inline-block w-38.25 border-2 border-[#684b02] rounded-[3px] ml-[28%] mt-10">
                                    <button
                                        type="submit"
                                        onClick={handleButtonClick}
                                        className="h-7.5 w-37.5 px-5 text-[#8f6806] text-[12px] font-semibold flex flex-row gap-1 items-center 
                                        border-2 border-[#f8e0a4] border-b-0 border-r-0 bg-[#E2B84B] cursor-pointer uppercase"
                                    >
                                        <MdOutlineKeyboardArrowRight /> Sign My Book
                                    </button>
                                    <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
                                </div>

                            </form>
                        </div>
                </div>
            </section>
            {/* ------------------------------------ End ----------------------------------- */}
        </>
    );
}