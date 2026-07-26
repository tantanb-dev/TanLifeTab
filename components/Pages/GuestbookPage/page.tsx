'use client'
import { useState, useRef, FormEvent } from "react"
import Image from "next/image";
import Link from "next/link";
import { VT323, Silkscreen, Patrick_Hand } from "next/font/google";
import Navbar1 from "@/components/Layout/navbar1";
import TabButtons from "@/components/Ui/TabButtons";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";


const vt323 = VT323({
    subsets: ["latin"],
    weight: "400",
});

const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: "400",
});

const Patrick = Patrick_Hand({
    subsets: ["latin"],
    weight: "400",
});


type GuestbookEntry = {
    name: string
    message: string
    avatar: string
}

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
    const [name, setName] = useState("")
    const [message, setMessage] = useState("")
    const [comments, setComments] = useState<GuestbookEntry[]>([])
    const [selectedAvatar, setSelectedAvatar] = useState(avatars[0])

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()

        if (message.trim() === "") {
            alert("Guestbook Not signed!")
            return
        }

        const entry = {
            name: name || "Anonymous",
            message,
            avatar: selectedAvatar,
        }

        setComments(prev => [entry, ...prev])
        setMessage("")
        setName("")
        alert("Guestbook signed! Thank you! :)")
    }


    const clickSound = useRef<HTMLAudioElement>(null);

    const playClick = () => {
        if (!clickSound.current) return;


        // Start from the beginning every click
        clickSound.current.currentTime = 0;

        // Play the sound
        clickSound.current.play();
    };

    const handleClick = () => {
        playClick();
    };


    return (
        <>
            <section id="Guestbook" className="w-full h-screen bg-[url('/Images/bg-img.png')] border-b-3 border-dashed border-blue-500 hidden md:block">
                <div className="flex flex-col gap-2 py-[5%] px-[8%]">

                    {/*Header */}
                    <div className="flex flex-row items-center gap-2">
                        <Image
                            src="/Icons/Guestbook-img.png"
                            alt="Profile"
                            width={43}
                            height={33}
                            className="h-[53px] w-[53px] mx-[1%]"
                        />
                        <h3 className={`text-amber-700 text-5xl font-bold uppercase ${silkscreen.className}`}>Guestbook</h3>
                    </div>

                    <div className="flex flex-row justify-between">
                        {/* Messages Box */}
                        <div className="w-[50vw] h-[40vh] bg-[#a4c9fc] text-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] 
                        overflow-y-scroll [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-2 border-[#4D7FC7] rounded-[5px] mt-[4%]">

                            
                            {/*The slider */}
                            <div className="border-l-2 border-l-[#4D7FC7] m-5">
                                {comments.map((entry, index) => (

                                    <div key={index} className="flex items-start gap-3 p-3 mt-2">
                                        <Image
                                            src={entry.avatar}
                                            alt={`${entry.name} avatar`}
                                            width={50}
                                            height={50}
                                            className="w-[50px] h-[50px] p-1"
                                        />

                                        <div
                                            className={`w-[600px] px-2 border-b border-dashed border-[#4D7FC7] last:border-b-2 pb-2 text-[#092142] text-[17px] ${Patrick.className}`}
                                        >
                                            <p className="font-bold text-[16px]">{entry.name}</p>
                                            <p className={`font-semibold ${vt323.className}`}>{entry.message}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>



                        {/* Input message */}
                        <div className="h-[50vh] w-[400px] bg-[#b7d8fb] border-[#041f4b] border-2 rounded-[4px] flex flex-col shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] mt-[-2%]">

                            {/* Tab Header */}
                            <div className="inline-block border-1 w-auto border-[#E2B84B] rounded-[2px]">
                                <div className="w-[100%] h-[30px] bg-[#fbc43a] flex flex-row items-center text-black border-2 border-[#f8e0a4] border-b-0 border-r-0 rounded-[2px] bg-[#E2B84B] justify-between p-2">
                                    <h3 className={`text-white font-semibold text-[12px] ${silkscreen.className}`}>Sign.txt</h3>
                                    <TabButtons />
                                </div>
                            </div>


                            {/* Content */}
                            <form onSubmit={handleSubmit} className="flex flex-col justify-center p-5 font-bold">

                                <div className="flex flex-row items-center gap-8 text-[#4D7FC7]">
                                    <label>Name :</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Type a username"
                                        className={`w-[250px] h-[30px] border-[#4D7FC7] border-2 rounded-[3px] bg-amber-200 ml-[8px] my-[10px] p-2 outline-none text-[#4D7FC7] font-normal text-[20px] required ${vt323.className}`}
                                    />
                                </div>



                                <div className="flex flex-row gap-2 text-[#4D7FC7]">
                                    <label className="my-2">Message :</label>
                                    <textarea
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        placeholder="Send a kind message"
                                        title="Message"
                                        className={`w-[250px] h-[90px] border-[#4D7FC7] border-2 rounded-[3px] bg-amber-200 ml-[8px] my-[10px] p-2 outline-none text-[#4D7FC7] font-normal text-[20px] require ${vt323.className}`}
                                    />
                                </div>

                                <div className="flex gap-3 flex-row items-center justify-around ml-8 mt-5 p-2 border-l-2 border-l-[#4D7FC7] overflow-x-scroll overflow-y-hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden w-[300px] h-[40px]">
                                    {avatars.map((avatar) => (
                                        <Image
                                            key={avatar}
                                            src={avatar}
                                            alt="Avatar"
                                            width={50}
                                            height={50}
                                            className={`cursor-pointer h-[40px] w-[40px] border-b-2 ${selectedAvatar === avatar
                                                ? "border-b-[#efc909]"
                                                : "border-b-transparent"
                                                }`}
                                            onClick={() => setSelectedAvatar(avatar)}
                                        />
                                    ))}
                                </div>



                                <div className="inline-block w-[153px] border-2 border-[#684b02] rounded-[3px] ml-[28%] mt-10">

                                    <button type="submit" onClick={handleClick}
                                        className="h-[30px] w-[150px] px-5 text-[#8f6806] text-[12px] font-semibold flex flex-row gap-1 items-center 
                                        border-2 border-[#f8e0a4] border-b-0 border-r-0 bg-[#E2B84B] cursor-pointer uppercase">
                                        <MdOutlineKeyboardArrowRight /> Sign My Book
                                    </button>
                                    <audio ref={clickSound} src="/audio/soundeffects/mouseClick.mp3" preload="auto" />
                                </div>

                            </form>


                        </div>

                    </div>
                </div>
            </section>

        </>

    );
}