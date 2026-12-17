"use client";

// ==============================  IMPORTS ==============================
import { useState, useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { MdArrowBack, MdDarkMode, MdLightMode, MdOutlineDelete, MdOutlineContactMail } from "react-icons/md";
import { ImWindows } from "react-icons/im";
import { IoPower, IoSettingsOutline, IoInformationCircle } from "react-icons/io5";
import { FaHome, FaTerminal } from "react-icons/fa";
import { GrContactInfo } from "react-icons/gr";
import { AiOutlineFolderOpen } from "react-icons/ai";
import { FaRegAddressBook } from "react-icons/fa6";
import { BsArrowRightCircle } from "react-icons/bs";
import { RiTerminalBoxLine } from "react-icons/ri";
import { PiFolderLockFill } from "react-icons/pi";
import { CgGames } from "react-icons/cg";
import "@hackernoon/pixel-icon-library/fonts/iconfont.css";

import { pixeloid } from "@/lib/fonts";
import TaskbarButtons from "@/components/Layout/TaskbarButtons";
import TaskbarButtons2 from "@/components/Layout/TaskbarButtons2";
import TaskbarEndButtons from "@/components/Layout/TaskbarEndButtons";
import Terminal from "../StartMenuItems/terminal";
import FunStuff from "../StartMenuItems/FunStuffItems/funStuff";

// ==============================  INTERFACES ==============================
interface TaskbarProps {
  className: string;
}

interface PopupItem {
  id: string;
  text: string;
  icon: ReactNode;
  color: string;
  context: string;
  button: ReactNode;
  content: ReactNode;
}

// ==============================  STATIC DATA ==============================
const LINKS = [
  { name: "Home", icon: <FaHome className="text-red-400" />, href: "/Home", id: "#Home" },
  { name: "About", icon: <GrContactInfo className="text-blue-500" />, href: "/About", id: "#About" },
  { name: "Projects", icon: <AiOutlineFolderOpen className="text-yellow-400" />, href: "/Projects", id: "#Projects" },
  { name: "Guestbook", icon: <FaRegAddressBook className="text-green-500" />, href: "/Guestbook", id: "#Guestbook" },
  { name: "Contact", icon: <MdOutlineContactMail className="text-brown-800" />, href: "/Contact", id: "#Contact" },
];

const TASKBAR_ITEMS: PopupItem[] = [
  {
    id: "theme",
    text: "Theme",
    icon: <MdLightMode className="text-yellow-300" />,
    color: "text-yellow-400",
    context: "Toggle your system theme to match your mood. Dark mode is best for late-night coding.",
    button: "",
    content: "",
  },
  {
    id: "funStuff",
    text: "Fun Stuff",
    icon: <CgGames className="text-blue-500" />,
    color: "text-green-400",
    context: "Here you will find pixel art, mini-games, and other digital treasures.",
    button: <BsArrowRightCircle />,
    content: "",
  },
  {
    id: "secretFolder",
    text: "Secret Folder",
    icon: <PiFolderLockFill className="text-yellow-400" />,
    color: "text-red-400",
    context: "Access denied! This folder is for the eyes of the Dreamer only.",
    button: <BsArrowRightCircle />,
    content: "",
  },
  {
    id: "terminal",
    text: "Terminal",
    icon: <FaTerminal className="text-green-500" />,
    color: "text-blue-400",
    context: "System ready. Type '/help' to see available commands.",
    button: <RiTerminalBoxLine />,
    content: <Terminal />,
  },
  {
    id: "aboutTanOs",
    text: "About TanOs",
    icon: <IoInformationCircle className="text-blue-500" />,
    color: "text-purple-400",
    context: "TanOs v1.0 - Built with Next.js and a lot of love.",
    button: "",
    content: "",
  },
];

// ==============================  TASKBAR COMPONENT ==============================
export default function Taskbar({ className }: TaskbarProps) {
  // ------------------------------- menu & popup state ------------------------------
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [startOpen, setStartOpen] = useState(false);
  const [activePopup, setActivePopup] = useState<string | null>(null);
  const [funStuffOpen, setFunStuffOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [shutDownOpen, setShutDownOpen] = useState(false);

  // ------------------------------- refs ------------------------------
  const clickSound = useRef<HTMLAudioElement>(null);
  const startRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const funStuffRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  // ------------------------------- handlers ------------------------------
  const playClick = () => {
    if (!clickSound.current) return;
    clickSound.current.currentTime = 0;
    clickSound.current.play().catch(() => {});
  };

  const handleSwitchClick = () => {
    playClick();
    setIsDarkMode((prev) => !prev);
  };

  const handleStartClick = () => {
    playClick();
    setStartOpen((prev) => !prev);
    setActivePopup(null);
    setFunStuffOpen(false);
    setTerminalOpen(false);
  };

  const handleShutDownClick = () => {
    playClick();
    setStartOpen(false);
    setShutDownOpen((prev) => !prev);
  };

  const handlePopupClick = (id: string) => {
    playClick();
    setActivePopup((prev) => (prev === id ? null : id));
    setStartOpen(false);
  };

  const handleOpenClick = (id: string) => {
    playClick();
    setStartOpen(false);

    if (id === "funStuff") {
      setActivePopup(null);
      setTerminalOpen(false);
      setFunStuffOpen(true);
      return;
    }

    if (id === "terminal") {
      setActivePopup(null);
      setFunStuffOpen(false);
      setTerminalOpen(true);
      return;
    }

    setFunStuffOpen(false);
    setTerminalOpen(false);
    setActivePopup((prev) => (prev === id ? null : id));
  };

  const handleBackClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    playClick();
    setFunStuffOpen(false);
    setActivePopup("funStuff");
  };

  const handleOpenApp = (appName: string) => {
    playClick();
    setStartOpen(false);
    setFunStuffOpen(false);
    setTerminalOpen(false);
    setActivePopup(null);

    if (appName === "FunStuff") {
      setFunStuffOpen(true);
    } else if (appName === "Terminal") {
      setTerminalOpen(true);
    } else if (appName === "SecretFolder") {
      setActivePopup("secretFolder");
    } else if (appName === "AboutTanOs") {
      setActivePopup("aboutTanOs");
    }
  };

  // ------------------------------- effects ------------------------------
  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      const target = e.target as Node;

      if (startRef.current && !startRef.current.contains(target)) {
        setStartOpen(false);
      }
      if (popupRef.current && !popupRef.current.contains(target)) {
        setActivePopup(null);
      }
      if (funStuffRef.current && !funStuffRef.current.contains(target)) {
        setFunStuffOpen(false);
      }
      if (terminalRef.current && !terminalRef.current.contains(target)) {
        setTerminalOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    document.body.dataset.theme = isDarkMode ? "dark" : "light";
  }, [isDarkMode]);

  const activePopupItem = TASKBAR_ITEMS.find((item) => item.id === activePopup);

  // ------------------------------- render ------------------------------
  return (
    <>
      {/* ==============================  TASKBAR BAR CONTAINER ============================== */}
      <div className={`flex items-center px-[3%] z-50 ${className}`}>
        <div className="relative flex items-center justify-between w-full">
          {/* ------------------------------- start button ------------------------------ */}
          <div className="flex flex-row gap-4">
            <button
              type="button"
              onClick={handleStartClick}
              style={{ backgroundColor: "#E2B84B" }}
              className="px-3 h-8 rounded-md border-2 border-t-white border-l-white border-r-gray-700 border-b-gray-700 active:border-t-gray-700 active:border-l-gray-700 active:border-r-white active:border-b-white flex flex-row items-center gap-2 text-black cursor-pointer shadow-md"
            >
              <ImWindows className="text-xl text-blue-500" />
              Start
            </button>
          </div>

          {/* ------------------------------- start menu dropdown ------------------------------ */}
          {startOpen && (
            <div
              ref={startRef}
              className={`absolute bottom-12 left-0 w-75 h-100 bg-[#071d3b]/95 border-2 border-blue-400 overflow-hidden flex flex-col gap-4 p-4 rounded-lg shadow-2xl ${pixeloid.className}`}
            >
              {/* ------------------------------- start menu profile banner ------------------------------ */}
              <div className="flex flex-col w-full items-center justify-center bg-blue-600/50 p-3 rounded-md border border-blue-500">
                <div className="w-16 h-16 rounded-full bg-[#102A43] border-2 border-blue-300 overflow-hidden mb-2 shadow-inner relative">
                  <Image
                    src="/Images/tanlifetab-profile.png"
                    alt="Profile"
                    fill
                    sizes="64px"
                    className="absolute"
                  />
                </div>
                <h3 className="text-[14px] font-bold text-[#f3c44d] uppercase">
                  TanTan B
                </h3>
                <p className="text-[10px] text-blue-100 text-center">
                  My Little corner on the web!
                </p>
              </div>

              {/* ------------------------------- start menu body ------------------------------ */}
              <div className="flex flex-row gap-5 h-full">
                {/* ------------------------------- side rail controls ------------------------------ */}
                <div className="flex flex-col justify-between w-12 h-40 bg-[#05162e] rounded-b-md rounded-t-2xl border border-blue-800 items-center py-3 mt-15">
                  <div className="flex flex-col gap-3 items-center w-full">
                    <button
                      type="button"
                      onClick={handleSwitchClick}
                      aria-label="Toggle theme settings"
                      className="text-lg text-blue-300 hover:text-white cursor-pointer"
                    >
                      <IoSettingsOutline />
                    </button>
                    <button
                      type="button"
                      onClick={handleSwitchClick}
                      aria-label="Toggle dark or light mode"
                      className="p-1 text-lg flex items-center justify-center text-[#E2B84B] outline-none cursor-pointer hover:bg-blue-700 rounded"
                    >
                      {isDarkMode ? <MdDarkMode /> : <MdLightMode />}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleShutDownClick}
                    aria-label="Shut down system"
                    className="bg-none cursor-pointer mt-auto"
                  >
                    <IoPower className="text-lg text-red-400 hover:text-red-300" />
                  </button>
                </div>

                {/* ------------------------------- pages & system lists ------------------------------ */}
                <div className="flex flex-col w-full gap-4 overflow-y-auto pr-1 scrollbar-none py-2 h-60">
                  <div className="flex flex-col">
                    <h4 className="text-[#f3c44d] text-xs font-bold mb-2 pl-1">
                      Pages
                    </h4>
                    {LINKS.map((link) => (
                      <Link
                        key={link.name}
                        onClick={playClick}
                        href={link.href}
                        className="flex items-center gap-2 px-2 py-1.5 text-[12px] text-white hover:bg-blue-700 rounded cursor-pointer transition-colors border border-transparent hover:border-blue-400"
                      >
                        {link.icon} {link.name}
                      </Link>
                    ))}
                  </div>

                  <div className="flex flex-col">
                    <h4 className="text-[#f3c44d] text-xs font-bold mb-2 pl-1">
                      System
                    </h4>
                    {TASKBAR_ITEMS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handlePopupClick(item.id)}
                        className="flex items-center gap-2 px-2 py-1.5 text-[12px] text-white hover:bg-blue-700 rounded cursor-pointer transition-colors border border-transparent hover:border-blue-400 text-left"
                      >
                        {item.icon} {item.text}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ------------------------------- center taskbar buttons ------------------------------ */}
          <div className="flex-1 flex justify-around">
            <TaskbarButtons />
            <TaskbarButtons2 />
          </div>

          {/* ------------------------------- right end buttons ------------------------------ */}
          <TaskbarEndButtons
            isDarkMode={isDarkMode}
            onThemeToggle={handleSwitchClick}
          />
        </div>
      </div>

      {/* ==============================  SYSTEM INFO POPUP CONTAINER ============================== */}
      {activePopup && !funStuffOpen && activePopupItem && (
        <div
          ref={popupRef}
          className={`fixed bottom-20 left-30 w-72 h-35 bg-[#071d3b] border-2 border-blue-400 rounded-lg shadow-2xl p-4 z-50 ${pixeloid.className}`}
        >
          {/* ------------------------------- popup header ------------------------------ */}
          <div className="flex items-center justify-between mb-3 border-b border-dashed border-blue-500 pb-2">
            <div className="flex items-center gap-2">
              <span className={`text-lg ${activePopupItem.color || "text-blue-400"}`}>
                {activePopupItem.icon}
              </span>
              <h3 className="text-sm font-bold text-white">
                {activePopupItem.text}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setActivePopup(null)}
              aria-label="Close popup"
              className="text-red-400 hover:text-red-300 cursor-pointer"
            >
              <MdOutlineDelete />
            </button>
          </div>

          {/* ------------------------------- popup body & action ------------------------------ */}
          <p className="text-[12px] text-blue-100 leading-5">
            {activePopupItem.context}
          </p>
          {activePopupItem.button && (
            <button
              type="button"
              onClick={() => handleOpenClick(activePopupItem.id)}
              className="text-base ml-[95%] cursor-pointer"
              title="Open"
            >
              {activePopupItem.button}
            </button>
          )}
        </div>
      )}

      {/* ==============================  FUN STUFF POPUP CONTAINER ============================== */}
      {funStuffOpen && (
        <div
          ref={funStuffRef}
          className={`fixed bottom-20 left-30 w-72 h-48 bg-[#071d3b] border-2 border-blue-400 rounded-lg shadow-2xl p-4 z-50 overflow-hidden ${pixeloid.className}`}
        >
          {/* ------------------------------- fun stuff header ------------------------------ */}
          <div className="flex items-center justify-between border-b border-dashed border-blue-500 pb-2">
            <div className="flex items-center gap-2">
              <CgGames className="text-blue-400 text-lg" />
              <h3 className="text-sm font-bold text-white">Fun Stuff</h3>
            </div>
            <button
              type="button"
              onClick={handleBackClick}
              aria-label="Back to system info"
              className="text-blue-400 hover:text-white cursor-pointer"
            >
              <MdArrowBack />
            </button>
          </div>

          {/* ------------------------------- fun stuff content ------------------------------ */}
          <FunStuff />
        </div>
      )}

      {/* ==============================  TERMINAL POPUP CONTAINER ============================== */}
      {terminalOpen && (
        <div
          ref={terminalRef}
          className={`fixed bottom-20 left-30 shadow-2xl p-4 z-50 ${pixeloid.className}`}
        >
          {/* ------------------------------- terminal window ------------------------------ */}
          <Terminal
            theme={isDarkMode ? "dark" : "light"}
            onSetTheme={(theme) => setIsDarkMode(theme === "dark")}
            onExit={() => setTerminalOpen(false)}
            onOpenApp={handleOpenApp}
          />
        </div>
      )}

      {/* ==============================  SHUTDOWN OVERLAY CONTAINER ============================== */}
      {shutDownOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="shutdown-title"
          className={`fixed inset-0 z-50 bg-[#020d21]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 ${pixeloid.className}`}
        >
          {/* ------------------------------- shutdown window card ------------------------------ */}
          <div className="w-full max-w-sm overflow-hidden border-2 border-[#397EBB] bg-(--palette-bfd9ff) window-glow rounded-xs text-center">
            {/* ------------------------------- title bar ------------------------------ */}
            <div className="h-7 bg-(--palette-blue-400) border-b border-[#397EBB] relative">
              <div className="absolute inset-0 bg-transparent border-t-2 border-l-2 border-(--palette-blue-200) rounded-xs flex items-center justify-between px-2">
                <span className="text-[10px] tracking-widest uppercase text-[#E1EDF5]">
                  Power.exe
                </span>
                <span className="text-[10px] text-[#a6d9f2]">● OFF</span>
              </div>
            </div>

            {/* ------------------------------- shutdown content ------------------------------ */}
            <div className="flex flex-col items-center gap-4 px-6 py-8">
              <div className="w-12 h-12 rounded-xs border-2 border-[#397EBB] bg-(--palette-021330) flex items-center justify-center text-2xl text-[#FFD16A] animate-pulse">
                ⏻
              </div>

              <div className="flex flex-col gap-1">
                <h2
                  id="shutdown-title"
                  className="text-xl text-(--palette-0c3479) font-bold tracking-widest uppercase"
                >
                  System Shut Down...
                </h2>
                <p className="text-xs text-(--palette-14469c) tracking-wider">
                  TanOs~TanLifeTab · Safe to power back on
                </p>
              </div>

              {/* ------------------------------- power on action ------------------------------ */}
              <Link
                href="/"
                onClick={handleShutDownClick}
                className="mt-3 px-6 py-2 bg-[#4c63fa] hover:bg-[#3a4fd0] active:translate-y-0.5 text-white rounded-[5px] border border-white text-xs tracking-wider uppercase cursor-pointer transition-all shadow-sm"
              >
                Turn On
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ==============================  AUDIO ELEMENT ============================== */}
      <audio
        ref={clickSound}
        src="/audio/soundeffects/mouseClick.mp3"
        preload="auto"
      />
    </>
  );
}
