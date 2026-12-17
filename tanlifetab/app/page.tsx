"use client";

// ==============================  IMPORTS ==============================
import LeftSection from "@/components/Sections/Left";
import MiddleSection from "@/components/Sections/Middle";
import RightSection from "@/components/Sections/Right";
import Taskbar from "@/components/Layout/Taskbar";
import AddressBar from "@/components/Layout/AddressBar";

// ==============================  COVER PAGE COMPONENT ==============================
export default function CoverPage() {
  // ------------------------------- render ------------------------------
  return (
    <main className="bg-grid bg-(--palette-bg) min-h-screen w-full flex flex-col">
      {/* ==============================  ADDRESS BAR CONTAINER ============================== */}
      <AddressBar />

      {/* ==============================  MAIN DESKTOP CONTENT CONTAINER ============================== */}
      <div className="w-full flex-1 flex flex-col items-stretch sm:flex-row md:flex-row xl:flex-row gap-3 px-2 pt-16 pb-14">
        {/* ------------------------------- left section ------------------------------ */}
        <LeftSection />

        {/* ------------------------------- middle section ------------------------------ */}
        <MiddleSection />

        {/* ------------------------------- right section ------------------------------ */}
        <RightSection />
      </div>

      {/* ==============================  TASKBAR CONTAINER ============================== */}
      <Taskbar
        className="fixed bottom-0 left-0 w-full md:h-8 lg:h-10 bg-(--palette-blue-200) border-t-2 border-r-2 border-[#397EBB] rounded-md z-50"
      />
    </main>
  );
}
