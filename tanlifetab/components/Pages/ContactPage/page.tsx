'use client'

import { VT323, Silkscreen } from "next/font/google";
import { BiSolidContact } from "react-icons/bi";
import { IoIosSend } from "react-icons/io";
import { IoMdContacts } from "react-icons/io";
import { LuMessagesSquare } from "react-icons/lu";
import { SiGmail } from "react-icons/si";
import { FaGithub } from "react-icons/fa";
import { BsSubstack } from "react-icons/bs";

const vt323 = VT323({
    subsets: ["latin"],
    weight: "400",
});

const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: "400",
});

// ✅ Fixed: Removed duplicate email, added Substack URL
const contactItems = [
    {
        id: "email",
        name: "Email",
        text: "tantanb242@gmail.com",
        icon: <SiGmail className="text-red-500" />,
        href: "mailto:tantanb242@gmail.com"
    },
    {
        id: "github",
        name: "GitHub",
        text: "github.com/tantanb-dev",
        icon: <FaGithub className="text-gray-800" />,
        href: "https://github.com/tantanb-dev"
    },
    {
        id: "substack",
        name: "Substack",
        text: "substack.com/@tantanb",
        icon: <BsSubstack className="text-orange-500" />,
        href: "https://tantanb.substack.com"
    },
];

export default function ContactSection() {
    return (
        <>
            <section
                id="Contact"
                      className="w-full h-auto bg-[url('/Images/bg-img.png')] border-b-3 border-dashed border-blue-500 hidden md:block">
                        
                <div className="flex flex-col gap-20 py-[5%] px-[8%]">

                    {/* --------------------------------- Header --------------------------------- */}
                    <div className="flex flex-col gap-2 border-b-2 border-blue-300 w-full">

                        <div className="flex flex-row gap-2 items-center">
                        <BiSolidContact className="text-blue-400 mx-[1%] shadow-black/60 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]" />

                            <h3 className={`text-amber-400 text-5xl font-bold uppercase [-webkit-text-stroke:2px_black] ${silkscreen.className}`}>
                                Contact
                            </h3>
                        </div>
                        <p className={`mx-8 text-[#08023a] text-lg tracking-[0.2em] word-[0.5em] ${vt323.className}`}> Things I am writing, building and tinkering with. </p>
                    </div>
                    {/* ------------------------------------ End ----------------------------------- */}


                {/* Contact Grid */}
                <div className="flex flex-wrap gap-20 px-[10%]">

                    {/* Contact Info Card */}
                    <div className={`w-full md:w-78.5 h-100 bg-white border border-black rounded-md flex flex-col justify-between shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-black text-black ${vt323.className}`}>

                        {/* Header */}
                        <div className="m-3 flex flex-wrap gap-1 border-b border-black w-70 uppercase">
                            <IoMdContacts className="text-2xl text-blue-600" />
                            Get In Touch
                        </div>

                        {/* Contact List */}
                        <ul className="flex flex-col items-center gap-3 h-85 w-full px-3">
                            {contactItems.map((item) => (
                                <li
                                    key={item.id}
                                    className="border border-amber-800 rounded-md w-full h-13 flex flex-wrap gap-2 items-center pl-2 hover:bg-amber-50 transition-colors cursor-pointer"
                                >
                                    <div className="text-2xl border border-amber-700 rounded-sm p-1 bg-yellow-100">
                                        {item.icon}
                                    </div>
                                    <span className="flex flex-col">
                                        <h3 className="text-xs font-semibold">{item.name}</h3>
                                        <a
                                            href={item.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs text-blue-600 hover:underline"
                                        >
                                            {item.text}
                                        </a>
                                    </span>
                                </li>
                            ))}
                        </ul>

                        {/* Footer Note */}
                        <div className="w-70 h-12 mx-3 mb-5 border border-black rounded-sm text-sm text-center pt-2 bg-amber-50">
                            I usually reply within the days I can! 😊
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form
                        className={`flex flex-col border border-black rounded-lg h-105 w-full md:w-100 p-3 bg-[#b3d9ff] shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-black text-black ${vt323.className}`}
                    >
                        <h3 className="text-2xl flex flex-wrap gap-2 mb-3">
                            <LuMessagesSquare className="text-2xl text-blue-600" />
                            Send A Message!
                        </h3>

                        <div className="flex flex-col gap-3 mt-2">

                            {/* Name */}
                            <div className="flex flex-col gap-1">
                                <label htmlFor="name" className="text-sm font-semibold">Name:</label>
                                <input
                                    id="name"
                                    type="text"
                                    placeholder="Enter your name..."
                                    className="border-2 border-[#8091f0] rounded-md pl-2 outline-none focus:border-blue-500 transition-colors"
                                />
                            </div>

                            {/* Email */}
                            <div className="flex flex-col gap-1">
                                <label htmlFor="email" className="text-sm font-semibold">Email:</label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email..."
                                    className="border-2 border-[#8091f0] rounded-md pl-2 outline-none focus:border-blue-500 transition-colors"
                                />
                            </div>

                            {/* Subject */}
                            <div className="flex flex-col gap-1">
                                <label htmlFor="subject" className="text-sm font-semibold">Subject:</label>
                                <input
                                    id="subject"
                                    type="text"
                                    placeholder="Enter your subject..."
                                    className="border-2 border-[#8091f0] rounded-md pl-2 outline-none focus:border-blue-500 transition-colors"
                                />
                            </div>

                            {/* Message */}
                            <div className="flex flex-col gap-1">
                                <label htmlFor="message" className="text-sm font-semibold">Message:</label>
                                <textarea
                                    id="message"
                                    placeholder="Write a message..."
                                    className="border-2 border-[#8091f0] rounded-md h-20 outline-none pl-2 resize-none focus:border-blue-500 transition-colors"
                                />
                            </div>

                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-40 h-8 bg-blue-700 border border-black rounded-md mt-4 ml-auto hover:bg-blue-600 transition-colors mx-25"
                        >
                            <h3 className="border-t-3 border-l-3 border-blue-500 w-full h-full rounded-md flex flex-wrap justify-center items-center gap-1 cursor-pointer">
                                <IoIosSend />
                                Send
                            </h3>
                        </button>
                    </form>

                </div>
                </div>

            </section>
        </>
    );
}