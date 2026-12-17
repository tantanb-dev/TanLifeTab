"use client";

// ==============================  IMPORTS ==============================
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import { FaInternetExplorer } from "react-icons/fa";
import { VT323, Patrick_Hand, Pixelify_Sans, Silkscreen } from "next/font/google";

import TabButtons from "@/components/Ui/TabButtons";

// ==============================  FONTS ==============================
const vt323 = VT323({
  subsets: ["latin"],
  weight: "400",
});

const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const patrick = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
});

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

// ==============================  DATA ==============================
const FULL_GREETING = "Hello, little traveler!";
const FULL_WELCOME =
  "Welcome to my little corner on the web. This is my space where I share interesting things about me.";

const BOOKS = [
  {
    image: "/Images/ADA_bookcover.png",
    name: "A Devil's Angel",
    synopsis:
      "Two rivals who are destined to be enemies on the battle found comfort and love in each other. The daughter of hell claiming the son of heaven.",
    type: "Novel",
    chapter: "50+",
    status: "Editing",
  },
  {
    image: "/Images/HS&HM-bookcover.png",
    name: "Her Sun & His Moon",
    synopsis:
      "Two bestfriends caught at the crossroad between love and friendship. Sun: Friendship Moon:Love ",
    type: "Poetry-Novella",
    chapter: "36",
    status: "Finished",
  },
  {
    image: "/Images/TYI_bookcover.jpg",
    name: "Tag You're It!",
    synopsis:
      "A game played with human lives by monsters, creating an never ending cycle of torment and fear.",
    type: "Novella",
    chapter: "---",
    status: "Writing",
  },
  {
    image: "/Images/IDY_bookcover.png",
    name: "I Dare You",
    synopsis:
      "A game eneding in tregedy, disrupted the life a highschool girl leading to revenge for her bestfriend.",
    type: "Short Story",
    chapter: "1",
    status: "Finished",
  },
  {
    image: "/Images/AJTSJ_bookcover.png",
    name: "A Journal Of A Tech Startup Journey",
    synopsis:
      "A journal entry of my journey to building my first app for a tech startup.",
    type: "Journal",
    chapter: "---",
    status: "Writing",
  },
  {
    image: "",
    name: "New Nov",
    synopsis:
      "Driven by grief, a boy went back in time to try and save his bestfriend.",
    type: "Novella",
    chapter: "---",
    status: "Unstarted",
  },
];

// ==============================  REUSABLE TITLE BAR ==============================
function WindowTitleBar({ title }: { title: string }) {
  return (
    <div className="h-7 w-full bg-(--palette-blue-400) border-b border-[#397EBB] shadow-xs shadow-gray-600 relative">
      <div className="absolute inset-0 bg-transparent border-t-2 border-l-2 border-(--palette-blue-200) rounded-xs flex flex-row items-center justify-between px-1">
        <h3 className={`text-[#E1EDF5] text-[10px] ${silkscreen.className}`}>
          {title}
        </h3>
        <TabButtons />
      </div>
    </div>
  );
}

// ==============================  MIDDLE SECTION COMPONENT ==============================
export default function MiddleSection() {
  // ------------------------------- typewriter state ------------------------------
  const [typedGreeting, setTypedGreeting] = useState("");
  const [typedWelcome, setTypedWelcome] = useState("");

  // ------------------------------- modal state ------------------------------
  const [writingProjOpen, setWritingProjOpen] = useState(false);
  const [scrapbookOpen, setScrapbookOpen] = useState(false);

  // ------------------------------- refs ------------------------------
  const clickAudioRef = useRef<HTMLAudioElement | null>(null);
  const writingProjRef = useRef<HTMLDivElement>(null);
  const writingTriggerRef = useRef<HTMLButtonElement>(null);
  const scrapbookRef = useRef<HTMLDivElement>(null);
  const scrapbookTriggerRef = useRef<HTMLButtonElement>(null);

  // ------------------------------- handlers ------------------------------
  const playClickSound = () => {
    if (!clickAudioRef.current) {
      clickAudioRef.current = new Audio("/audio/click.mp3");
    }
    clickAudioRef.current.currentTime = 0;
    clickAudioRef.current.play().catch(() => {});
  };

  const handleWritingProjClick = () => {
    setWritingProjOpen((prev) => !prev);
  };

  const handleScrapbookClick = () => {
    setScrapbookOpen((prev) => !prev);
  };

  // ------------------------------- tab items ------------------------------
  const tabContent = [
    {
      name: "Scrapbook",
      image: "/Icons/SB-img.png",
      width: 92,
      action: handleScrapbookClick,
      isScrapbook: true,
    },
    {
      name: "Blog",
      image: "/Icons/Blog.png",
      width: 48,
      action: undefined,
      isScrapbook: false,
    },
    {
      name: "Plans",
      image: "/Icons/Plans-Icon.png",
      width: 75,
      action: undefined,
      isScrapbook: false,
    },
    {
      name: "Folder",
      image: "/Images/SB-img.png",
      width: 28,
      action: undefined,
      isScrapbook: false,
    },
  ];

  // ------------------------------- typewriter effects ------------------------------
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setTypedGreeting(FULL_GREETING.slice(0, index));
      index++;
      if (index > FULL_GREETING.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (typedGreeting !== FULL_GREETING) return;
    let index = 0;
    const timer = setInterval(() => {
      setTypedWelcome(FULL_WELCOME.slice(0, index));
      index++;
      if (index > FULL_WELCOME.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, [typedGreeting]);

  // ------------------------------- modal escape & focus effects ------------------------------
  useEffect(() => {
    if (!writingProjOpen && !scrapbookOpen) return;

    const activeTrigger = writingProjOpen
      ? writingTriggerRef.current
      : scrapbookTriggerRef.current;
    const activeDialog = writingProjOpen
      ? writingProjRef.current
      : scrapbookRef.current;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setWritingProjOpen(false);
        setScrapbookOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    activeDialog?.querySelector<HTMLButtonElement>("button")?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      activeTrigger?.focus();
    };
  }, [writingProjOpen, scrapbookOpen]);

  // ------------------------------- render ------------------------------
  return (
    <>
      <div className="flex flex-col gap-3 w-full">
        {/* ==============================  MAIN SECTION CONTAINER ============================== */}
        <section className="min-h-120 overflow-hidden border-2 border-[#397EBB] bg-(--palette-bfd9ff) window-glow rounded-xs">
          <WindowTitleBar title="Welcome.text" />

          {/* ------------------------------- welcome & explorer panel ------------------------------ */}
          <div className="bg-(--palette-102a43) m-1 flex flex-col lg:flex-row min-h-72">
            {/* ------------------------------- greeting & explorer cta ------------------------------ */}
            <div className="flex flex-col w-full lg:w-[55%] px-6">
              <h3
                className={`py-3 text-[#FFD76A] text-4xl flex flex-row font-bold uppercase ${vt323.className}`}
              >
                <div className="star">✨</div>
                Welcome to TanLifeTab
                <div className="moonGlow">🌙</div>
              </h3>

              <div
                className={`py-2 text-[#E2B84B] flex flex-col text-[16px] w-full max-w-100 ${pixelify.className}`}
              >
                <p>
                  {typedGreeting.split("").map((char, index) => (
                    <span
                      key={index}
                      className="inline-block animate-bounce-letter"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      {char}
                    </span>
                  ))}
                  <span className="animate-pulse">|</span>
                </p>
                <p>{typedWelcome}</p>
              </div>

              <div className="flex flex-col w-full max-w-[18rem]">
                <div className="flex flex-col gap-2 py-3">
                  <p className={`text-[#FFD76A] text-sm ${patrick.className}`}>
                    This site is best viewed with
                  </p>

                  <div className="flex flex-row w-auto gap-2">
                    <button
                      type="button"
                      onClick={playClickSound}
                      className="h-10 bg-blue-500 flex items-center border-2 border-[#BFD9FF] rounded-xs gap-3 px-5 cursor-pointer"
                    >
                      <FaInternetExplorer className="text-3xl text-[#E2B84B]" />
                      <p className={`text-md ${vt323.className}`}>
                        File Explorer+
                      </p>
                    </button>
                    <h3 className="mx-auto text-2xl moonGlow">✨</h3>
                  </div>
                </div>
                <p className={`text-[#FFD76A] text-[15px] ${patrick.className}`}>
                  Grab a drink, stay a while, and enjoy your visit! 🥂
                </p>
              </div>
            </div>

            {/* ------------------------------- window cat illustration ------------------------------ */}
            <div className="relative sm:w-[10%] w-full lg:w-[45%] aspect-video mt-5 mr-5 border-blue-500 border-2 mb-5">
              <Image
                src="/Images/Catt-bg.png"
                alt="Cat-on-window-Image"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </div>


        {/* ==============================  SECOND SECTION CONTAINER ============================== */}
          <WindowTitleBar title="Life Of Mine.net" />

          {/* ------------------------------- life tabs row ------------------------------ */}
          <div className="flex flex-row justify-around items-center">
            {tabContent.map((tab) => (
              <button
                key={tab.name}
                ref={tab.isScrapbook ? scrapbookTriggerRef : undefined}
                type="button"
                onClick={tab.action}
                className="flex flex-col text-center text-(--palette-010c1e) cursor-pointer"
              >
                <Image
                  src={tab.image}
                  alt={`${tab.name} cover`}
                  width={tab.width}
                  height={100}
                  style={{ width: tab.width, height: "auto" }}
                  className="transition-transform duration-500 hover:scale-105 outline-none"
                />
                <p className={`text-md ${vt323.className}`}>{tab.name}</p>
              </button>
            ))}
          </div>
        </section>

        {/* ==============================  BOTTOM TABS SECTION ============================== */}
        <section className="sm:flex-row flex flex-col lg:flex-row gap-3">
          {/* ==============================  GBA SP PROJECT CONTAINER ============================== */}
          <div className="md:h-43.5 lg:h-47 sm:h-1/2 w-full lg:w-1/2 flex flex-col gap-3 border-2 border-[#397EBB] bg-(--palette-bfd9ff) window-glow rounded-xs">
            <WindowTitleBar title="Silly Blog" />

            {/* ------------------------------- gba sp spotlight ------------------------------ */}
            <div className="flex flex-row gap-7 ml-10">
              <div className="flex flex-col text-center text-(--palette-010c1e) text-sm pl-8">
                <Image
                  src="/Icons/gba-Sp-img.png"
                  alt="GBA"
                  width={100}
                  height={100}
                />
              </div>
              <div className={`flex flex-col pt-2 w-full max-w-52 ${patrick.className}`}>
                <h3 className={`text-[20px] font-bold text-[#0c3479] ${vt323.className}`} >
                  My Old GBA SP!
                </h3>
                <p className="text-[12px] font-semibold text-(--palette-010c1e) leading-5">
                  I finally got my GBA SP working after a long time. Its an AGS
                  101. Ive been playing so many classic games non-stop.
                </p>
                <Link
                  href="/blog/gba-sp"
                  className="text-[#E2B84B] text-sm font-semibold flex flex-row items-center gap-1 underline"
                >
                  <MdOutlineKeyboardDoubleArrowRight /> Learn More...
                </Link>
              </div>
            </div>
          </div>

          {/* ==============================  PROJECTS SHOWCASE CONTAINER ============================== */}
          <div className="md:h-43.5 lg:h-47 sm:h-1/2 w-full lg:w-1/2 flex flex-col gap-3 border-2 border-[#397EBB] bg-(--palette-bfd9ff) window-glow rounded-xs">
            <WindowTitleBar title="Projects" />

            {/* ------------------------------- project category cards ------------------------------ */}
            <div className="flex flex-row justify-around lg:gap-3">
              {/* ------------------------------- writing card ------------------------------ */}
              <button
                ref={writingTriggerRef}
                type="button"
                onClick={handleWritingProjClick}
                aria-haspopup="dialog"
                aria-expanded={writingProjOpen}
                className="relative group sm:w-10 sm:h-20 lg:w-25 lg:h-30 overflow-hidden rounded-sm bg-[#ffffff] mt-2 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] cursor-pointer"
              >
                <Image
                  src="/Images/WritingProj-img.png"
                  alt="Writing"
                  fill
                  className="transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-white text-[10px] text-center p-2">
                  <h3 className="font-bold mb-1">Writing</h3>
                  <p>A full package of all my writings.</p>
                </div>
              </button>

              {/* ------------------------------- coding card ------------------------------ */}
              <button
                type="button"
                aria-label="View coding projects"
                className="relative group sm:w-10 sm:h-20 lg:w-25 lg:h-30 overflow-hidden rounded-sm bg-[#ffffff] mt-2 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] cursor-pointer"
              >
                <Image
                  src="/Images/CodingProj-img.png"
                  alt="Coding"
                  fill
                  className="transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-white text-[10px] text-center p-2">
                  <h3 className="font-bold mb-1">Coding</h3>
                  <p>Building multiple coding projects.</p>
                </div>
              </button>

              {/* ------------------------------- hardware card ------------------------------ */}
              <button
                type="button"
                aria-label="View hardware projects"
                className="relative group sm:w-10 sm:h-20 lg:w-25 lg:h-30 overflow-hidden rounded-sm bg-[#ffffff] mt-2 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] shadow-[#5495f1] cursor-pointer"
              >
                <Image
                  src="/Images/hardwareProj-Img.png"
                  alt="Hardware"
                  fill
                  className="transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-white text-[10px] text-center p-2">
                  <h3 className="font-bold mb-1">Hardware</h3>
                  <p>Building my very own tech devices.</p>
                </div>
              </button>
            </div>
          </div>
        </section>
      </div>




      {/* ==============================  WRITING MODAL CONTAINER ============================== */}
      {writingProjOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setWritingProjOpen(false);
            }
          }}
        >
          <div
            ref={writingProjRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="writing-projects-title"
            className="w-full max-w-2xl max-h-160 overflow-hidden rounded-sm border-2 border-[#397EBB] bg-(--palette-blue-300) shadow-2xl flex flex-col mb-5"
          >
            {/* ------------------------------- modal header ------------------------------ */}
            <div className="p-5 border-b-2 border-blue-200">
              <div className="flex items-start justify-between">
                <div>
                  <h2
                    id="writing-projects-title"
                    className="text-xl font-bold text-(--palette-172D59)"
                  >
                    My Writing Project
                  </h2>
                  <p className="text-sm text-blue-800/70 mt-1">
                    A little collection of stories in progress.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setWritingProjOpen(false)}
                  className="p-2 rounded-md hover:bg-blue-200 text-[#172D59] transition"
                  aria-label="Close projects"
                >
                  ✕
                </button>
              </div>

              <div className="flex justify-between items-center mt-5">
                <p className="text-xs font-semibold text-blue-900">
                  MY COLLECTION · {BOOKS.length} PROJECTS
                </p>
                <span className="text-xs bg-white text-blue-700 px-3 py-1 rounded-full">
                  All Projects
                </span>
              </div>
            </div>

            {/* ------------------------------- project list ------------------------------ */}
            <div className="flex flex-col gap-4 p-5 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-500">
              {BOOKS.map((book) => (
                <div
                  key={book.name}
                  className="flex gap-4 bg-white p-3 rounded-lg border border-blue-200 shadow-sm hover:shadow-md hover:border-blue-400 transition"
                >
                  <div className="relative w-24 h-32 shrink-0 rounded-md overflow-hidden bg-blue-100 flex items-center justify-center">
                    {book.image ? (
                      <Image
                        src={book.image}
                        alt={`${book.name} cover`}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="px-2 text-center text-xs font-bold text-blue-700">
                        {book.name}
                      </span>
                    )}
                  </div>

                  <div className={`flex flex-col flex-1 min-w-0 ${pixelify.className}`}>
                    <h3 className={`font-bold text-[#315783] text-xl ${vt323.className}`}>
                      {book.name}
                    </h3>
                    <p className="text-sm text-blue-500">{book.type}</p>

                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                      {book.synopsis}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                        {book.chapter} Chapters
                      </span>

                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        {book.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==============================  SCRAPBOOK MODAL CONTAINER ============================== */}
      {scrapbookOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setScrapbookOpen(false);
            }
          }}
        >
          <div ref={scrapbookRef} className="relative h-full w-full">
            <Image
              src="/Images/Scrapbook-Popup.jpg"
              alt="Scrapbook"
              fill
              sizes="400px"
            />
          </div>
        </div>
      )}
    </>
  );
}
