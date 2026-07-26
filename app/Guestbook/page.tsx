'use client'
import { useState, useEffect } from "react"
import Navbar1 from "@/components/Layout/navbar1";
import GuestbookSection from "@/components/Pages/GuestbookPage/page";



export default function Guestbook() {
     const [activeSection, setActiveSection] = useState ("Home");

  useEffect(() => {
    const sections =
    document.querySelectorAll("section");

    const observer = new IntersectionObserver (
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        });
      },
      { threshold: 0.5 }     
    );

    sections.forEach((section)=> 
    observer.observe(section));

    return () => observer.disconnect ();
  }, []);
    return (
        <>
         <Navbar1 activeSection={activeSection} />
            <GuestbookSection />
        </>
    );
}