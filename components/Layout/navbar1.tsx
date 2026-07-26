'use client'
import { pixeloid } from "@/lib/fonts";

type Navbar1Props = {
  activeSection: string;
};

export default function Navbar1({ activeSection }: Navbar1Props) {
  const links = [
    { name: "🏠 Home", href: "/Home", id: "#Home" },
    { name: "👤 About", href: "/About", id: "#About" },
    { name: "📁 Projects", href: "/Projects", id: "#Projects" },
    { name: "📖 Guestbook", href: "/Guestbook", id: "#Guestbook" },
    { name: "📧 Contact", href: "/Contact", id: "#Contact" },
  ];

  return (
    <nav className={`w-full h-[40px] border-1 bg-[#a3c5f4] border-blue-400 border-b-blue-500 flex flex-row justify-evenly items-center fixed top-0 z-50 uppercase ${pixeloid.className}`}>

      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className={`border-r-[1px] w-[300px] text-center text-[20px] cursor-pointer ${activeSection === link.id ? "text-[#4D7FC7]" : "text-[#E2B84B]"}`}
        >
          {link.name}
        </a>
      ))}

    </nav>
  );
}

