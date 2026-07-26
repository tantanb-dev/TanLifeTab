'use client'
import { useState, useEffect } from "react"
import Image from "next/image";
import { VT323 } from "next/font/google";
import Navbar1 from "@/components/Layout/navbar1";
import HomeSection from "@/components/Pages/HomePage/page"
import AboutSection from "@/components/Pages/AboutPage/page";
import ProjectsSection from "@/components/Pages/ProjectsPage/page";
import GuestbookSection from "@/components/Pages/GuestbookPage/page"
import ContactSection from "@/components/Pages/ContactPage/page";


const vt323 = VT323({
  subsets: ["latin"],
  weight: "400",
});



export default function Home() {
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

  <section id="Home"> <HomeSection /> </section>
  <section id="About"> <AboutSection /> </section>
  <section id="Projects"> <ProjectsSection /> </section>
  <section id="Guestbook"> <GuestbookSection /> </section>
  <section id="Contact"> <ContactSection /> </section>
    </>
  );
}



 