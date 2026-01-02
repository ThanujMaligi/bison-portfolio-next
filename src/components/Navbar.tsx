"use client";

import React, { useState, useEffect } from "react";
import Magnetic from "./ui/Magnetic";

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Overview", href: "#overview", activeId: "overview" },
    { label: "Projects", href: "#sound", activeId: "sound" },
    { label: "Skills", href: "#design", activeId: "design" },
    { label: "Contact", href: "#contact", activeId: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[99] transition-all duration-500 ${
        isScrolled
          ? "py-3 bg-black/75 border-b border-white/8 backdrop-blur-md"
          : "py-6 bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo (bison.automates) */}
        <div className="flex items-center gap-2 select-none cursor-pointer">
          <div className="w-5 h-5 rounded-full border-[3px] border-white relative">
            <div className="absolute -top-[5px] left-0 right-0 h-[2.5px] bg-white rounded-full"></div>
          </div>
          <span className="font-heading font-extrabold text-sm tracking-wider lowercase">bison.automates</span>
        </div>

        {/* Links (Centered pill container) */}
        <ul className="hidden md:flex items-center gap-2 bg-white/5 border border-white/8 rounded-full p-1.5 backdrop-blur-md">
          {navItems.map((item) => {
            const isActive = activeSection === item.activeId;
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`text-[10px] tracking-wider uppercase font-semibold px-5 py-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? "bg-white text-black" 
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Action Button */}
        <div className="flex items-center">
          <Magnetic>
            <a
              href="#contact"
              className="text-[10px] font-semibold tracking-widest uppercase bg-white text-black px-6 py-2.5 rounded-full hover:scale-105 active:scale-95 transition-transform cursor-pointer shadow-md"
            >
              Get In Touch
            </a>
          </Magnetic>
        </div>
      </div>
    </nav>
  );
}
