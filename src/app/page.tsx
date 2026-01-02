"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Preloader from "@/components/ui/Preloader";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/Navbar";
import TrainWindow from "@/components/TrainWindow";
import SceneWelcome from "@/components/scenes/SceneWelcome";
import SceneAbout from "@/components/scenes/SceneAbout";
import SceneOpenFor from "@/components/scenes/SceneOpenFor";
import OverviewSection from "@/components/sections/OverviewSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import TechSection from "@/components/sections/TechSection";
import BuildSection from "@/components/sections/BuildSection";
import ContactSection from "@/components/sections/ContactSection";
import ChatbotWidget from "@/components/sections/ChatbotWidget";
import Lenis from "@studio-freight/lenis";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [windowHeight, setWindowHeight] = useState(1000);
  const [activeSection, setActiveSection] = useState("overview");

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    if (isLoading) return;

    const lenis = new Lenis({
      duration: 1.6, // slightly slower, more deliberate scroll easing
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.85, // smoother scroll distances
      touchMultiplier: 1.5,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, [isLoading]);

  // Track window scroll height and scroll position
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    setScrollY(window.scrollY);
    setWindowHeight(window.innerHeight);
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", () => setWindowHeight(window.innerHeight));
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Set up intersection observers for vertical section navbar highlights
  useEffect(() => {
    if (isLoading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { 
        threshold: 0.2, 
        rootMargin: "-20% 0px -30% 0px"
      }
    );

    const sections = ["overview", "sound", "design", "highlights", "tech-specs", "contact"];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, [isLoading]);

  // Calculate parameters for sticky horizontal train journey stops (slower, longer travel distances)
  const pinSectionHeight = windowHeight * 5.2;
  
  // Calculate active stop index with wider margins for stable scenes
  let currentStop = 0;
  if (scrollY < windowHeight * 1.6) {
    currentStop = 0;
  } else if (scrollY >= windowHeight * 1.6 && scrollY < windowHeight * 3.2) {
    currentStop = 1;
  } else {
    currentStop = 2;
  }
  
  // Transition train window out when scrolling past 4.2 * windowHeight
  const fadeStart = windowHeight * 4.2;
  const fadeEnd = windowHeight * 5.0;
  
  let trainOpacity = 1;
  let trainScale = 1;
  
  if (scrollY > fadeStart) {
    const factor = Math.min((scrollY - fadeStart) / (fadeEnd - fadeStart), 1);
    trainOpacity = 1 - factor;
    trainScale = 1 - factor * 0.15; // scales down to 0.85
  }

  const renderScene = () => {
    switch (currentStop) {
      case 0:
        return <SceneWelcome key="welcome" />;
      case 1:
        return <SceneAbout key="about" />;
      case 2:
        return <SceneOpenFor key="openfor" />;
      default:
        return <SceneWelcome key="welcome" />;
    }
  };

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <Preloader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="relative min-h-screen bg-black">
          {/* Custom animated cursor */}
          <CustomCursor />

          {/* Floating Navigation */}
          <Navbar activeSection={activeSection} />

          {/* 1. STICKY HORIZONTAL STORYTELLING TRAIN WINDOW SECTION */}
          <div 
            className="relative w-full"
            style={{ height: `${pinSectionHeight}px` }}
          >
            {/* Sticky Wrapper */}
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">
              {/* Starry space background */}
              <div className="absolute inset-0 bg-[#000000] starry-bg pointer-events-none opacity-20" />
              
              {/* Sliding train stops indicators on side */}
              <div className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 z-40 hidden flex-col gap-4">
                {[0, 1, 2].map((idx) => (
                  <div
                    key={idx}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                      currentStop === idx ? "bg-white scale-125" : "bg-white/20"
                    }`}
                  />
                ))}
              </div>

              {/* Centered Train Window */}
              <div 
                className="w-full h-full flex items-center justify-center transition-all duration-300"
                style={{
                  opacity: trainOpacity,
                  transform: `scale(${trainScale})`,
                  display: trainOpacity === 0 ? "none" : "flex",
                }}
              >
                <TrainWindow currentStop={currentStop}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStop}
                      initial={{ opacity: 0, x: 80, filter: "blur(6px)" }}
                      animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, x: -80, filter: "blur(6px)" }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      {renderScene()}
                    </motion.div>
                  </AnimatePresence>
                </TrainWindow>
              </div>

              {/* Stop Indicator Label */}
              {trainOpacity > 0.1 && (
                <div 
                  className="absolute bottom-6 font-mono text-[9px] tracking-[0.25em] text-gray-500 uppercase z-30 transition-opacity duration-300"
                  style={{ opacity: trainOpacity }}
                >
                  Departed stop 0{currentStop + 1} // Scroll down to accelerate
                </div>
              )}
            </div>
          </div>

          {/* 2. VERTICAL PORTFOLIO SECTIONS */}
          <div 
            className="relative z-10 w-full bg-black"
            style={{ marginTop: `-${windowHeight * 0.4}px` }} // smoothly overlaps during train zoom-out
          >
            {/* Overview */}
            <OverviewSection />

            {/* Featured Projects */}
            <ProjectsSection />

            {/* Tech Showcase */}
            <TechSection />

            {/* Build with me opportunities */}
            <BuildSection />

            {/* Technical Specs anchor section */}
            <div id="tech-specs" className="py-1" />

            {/* Contact Form */}
            <ContactSection />

            {/* Footer */}
            <footer className="app-footer">
              <div className="footer-container">
                <div className="footer-left">
                  <span className="footer-logo">BISŌN</span>
                  <p className="text-[10px] text-gray-500 mt-1">&copy; 2026 BISON Studio. All rights reserved.</p>
                </div>
                <div className="footer-right">
                  <span className="footer-badge">
                    <div className="circular-badge-icon"></div>
                    <span className="badge-text">WEBSITE OF THE DAY</span>
                  </span>
                </div>
              </div>
            </footer>
          </div>

          {/* Live AI assistant chatbot */}
          <ChatbotWidget />
        </div>
      )}
    </>
  );
}
