"use client";

// ==============================  IMPORTS ==============================
import Image from "next/image";
import { BiSolidHeart } from "react-icons/bi";
import { VT323, Patrick_Hand, Pixelify_Sans, Silkscreen } from "next/font/google";

import TabButtons from "@/components/Ui/TabButtons";
import Player from "../Ui/MusicControls";

// ==============================  FONTS ==============================
const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const patrick = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
});

const vt323 = VT323({
  subsets: ["latin"],
  weight: "400",
});

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

// ==============================  DATA ==============================
const HP_HEARTS = [
  { id: 1, filled: true },
  { id: 2, filled: true },
  { id: 3, filled: true },
  { id: 4, filled: false },
];

// ==============================  REUSABLE TITLE BAR ==============================
function WindowTitleBar({ title }: { title: string }) {
  return (
    <div className="h-7 bg-(--palette-blue-400) border-b border-[#397EBB] shadow-xs shadow-gray-600 relative">
      <div className="absolute h-full w-full bg-transparent border-t-2 border-l-2 border-(--palette-blue-200) rounded-xs flex flex-row items-center justify-between px-1">
        <h3 className={`text-[#E1EDF5] text-[10px] ${silkscreen.className}`}>
          {title}
        </h3>
        <TabButtons />
      </div>
    </div>
  );
}

// ==============================  LEFT SECTION COMPONENT ==============================
export default function LeftSection() {
  // ------------------------------- render ------------------------------
  return (
    <div className="flex flex-col gap-3 w-full xl:w-62.5">
      {/* ==============================  PROFILE SECTION CONTAINER ============================== */}
      <section className="flex flex-col overflow-hidden border-2 border-[#397EBB] bg-(--palette-bfd9ff) window-glow rounded-xs">
        <WindowTitleBar title="Profile.exe" />

        {/* ------------------------------- profile image ------------------------------ */}
        <div className="relative h-37.5 w-full overflow-hidden border-b border-[#397EBB]">
          <Image
            src="/Images/tanlifetab-profile.png"
            alt="Profile"
            fill
            sizes="250px"
            className="object-cover"
          />
        </div>

        {/* ------------------------------- profile stats & status ------------------------------ */}
        <div className="bg-(--palette-bfd9ff) border-t border-[#397EBB]">
          <h3 className="text-[#FFD16A] text-center font-semibold mt-2 shadow-md shadow-grey-600">
            TanTan B
          </h3>

          <div className="flex gap-5 px-3 py-2">
            <div
              className={`flex flex-col text-(--palette-0c3479) text-[17px] ${vt323.className}`}
            >
              <span>Level :</span>
              <span>Class :</span>
              <span>Mood :</span>
              <span>HP :</span>
            </div>

            <div
              className={`flex flex-col text-(--palette-14469c) text-[17px] ${patrick.className}`}
            >
              <span>18</span>
              <span>Dreamer</span>
              <span>😁</span>

              <div className="flex items-center gap-1 text-[14px]">
                {HP_HEARTS.map((heart) => (
                  <BiSolidHeart
                    key={heart.id}
                    className={heart.filled ? "text-[#55BCEB]" : "text-[#203D66]"}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ------------------------------- status divider ------------------------------ */}
          <div className="border-t border-[#203D66]" />

          {/* ------------------------------- online status ------------------------------ */}
          <div
            className={`flex gap-2 px-3 py-1 text-(--palette-0c3479) text-[16px] ${patrick.className}`}
          >
            <span>Status:</span>
            <span className="text-[#8ACDAA]">● Online</span>
          </div>
        </div>
      </section>

      {/* ==============================  MUSIC SECTION CONTAINER ============================== */}
      <section className="flex flex-col overflow-hidden border-2 border-[#397EBB] bg-(--palette-bfd9ff) window-glow rounded-xs">
        <WindowTitleBar title="Now Playing" />

        {/* ------------------------------- music player ------------------------------ */}
        <div className="h-31 m-1 pt-3 bg-(--palette-032866) border border-[#397EBB] overflow-hidden shadow-xs shadow-blue-100">
          <Player />
        </div>
      </section>

      {/* ==============================  VISITOR COUNT SECTION CONTAINER ============================== */}
      <section className="flex flex-col overflow-hidden border-2 border-[#397EBB] bg-(--palette-bfd9ff) window-glow rounded-xs">
        <WindowTitleBar title="Visitor" />

        {/* ------------------------------- visitor counter ------------------------------ */}
        <div className="flex flex-col gap-1 px-3 py-1">
          <p
            className={`text-(--palette-0c3479) text-[14px] font-semibold ${pixelify.className}`}
          >
            You are visitor number:
          </p>
          <button
            type="button"
            className={`w-37.5 h-10 bg-(--palette-021330) shadow-sm shadow-gray-600 rounded-[5px] text-[#E2B84B] font-bold ${silkscreen.className}`}
          >
            1002334
          </button>
          <p
            className={`text-(--palette-0c3479) text-[14px] font-semibold ${pixelify.className}`}
          >
            Thank you for visiting. :D
          </p>
        </div>
      </section>
    </div>
  );
}
