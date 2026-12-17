"use client";

// ==============================  IMPORTS ==============================
import { ImArrowLeft, ImArrowRight } from "react-icons/im";
import { IoHomeOutline } from "react-icons/io5";
import { LuRefreshCw, LuSettings2 } from "react-icons/lu";
import { IoIosMenu } from "react-icons/io";
import { VT323, Silkscreen } from "next/font/google";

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

// ==============================  ADDRESS BAR COMPONENT ==============================
export default function AddressBar() {
  // ------------------------------- render ------------------------------
  return (
    <div className="w-full border-2 border-[#397EBB] bg-(--palette-blue-300) rounded-sm fixed z-10">
      {/* ==============================  WINDOW TITLE BAR CONTAINER ============================== */}
      <div className="h-5 flex flex-row items-center gap-3 border-b-2 border-[#397EBB] pl-3">
        <span className="bg-blue-800 w-4 h-3 flex justify-center items-center">
         <p className="text-(--palette-010c1e)"> ✦ </p>
        </span>
        <span className="moonGlow text-[#fde047] text-sm"> ✧ </span>
        <h4 className={`text-[10px] text-(--palette-010c1e) ${silkscreen.className}`}>
          {" "}
          TANLIFETAB COVERPAGE{" "}
        </h4>
        <span className="moonGlow text-[#fdd301] text-sm"> ✧ </span>
      </div>

      {/* ==============================  NAVIGATION & URL BAR CONTAINER ============================== */}
      <div className="h-7 flex flex-row gap-4 items-center ml-3">
        {/* ------------------------------- browser controls ------------------------------ */}
        <ImArrowLeft className="text-[#397EBB]" />
        <ImArrowRight className="text-[#397EBB]" />
        <IoHomeOutline className="text-[#397EBB]" />
        <LuRefreshCw className="text-[#397EBB]" />

        {/* ------------------------------- address input display ------------------------------ */}
        <div className="h-6 w-[85%] ml-5 border-2 border-[#397EBB] flex gap-2 items-center pl-2">
          <LuSettings2 className="text-[#397EBB]" />
          <p className={`text-xs text-(--palette-010c1e) ${vt323.className}`}>
            {" "}
            https://www.tanlifetab.net/{" "}
          </p>
        </div>

        {/* ------------------------------- menu icon ------------------------------ */}
        <IoIosMenu className="text-[#397EBB]" />
      </div>
    </div>
  );
}
