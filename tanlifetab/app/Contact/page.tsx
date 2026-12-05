'use client'
import { useState, useEffect } from "react"
import Navbar1 from "@/components/Layout/navbar1";
import AboutSection from "@/components/Pages/AboutPage/page";
import ContactSection from "@/components/Pages/ContactPage/page";



export default function About() {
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
            <ContactSection />
        </>
    );
}