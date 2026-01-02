"use client";

import React from "react";
import { motion } from "framer-motion";

interface TrainWindowProps {
  currentStop: number; // 0, 1, 2
  children?: React.ReactNode;
}

export default function TrainWindow({ currentStop, children }: TrainWindowProps) {
  // Define dynamic sky background lighting depending on stop index
  const skyBackgrounds = [
    "linear-gradient(180deg, #3b82f6 0%, #93c5fd 60%, #bae6fd 100%)", // Day / Midday transition
    "linear-gradient(180deg, #4c1d95 0%, #7c3aed 40%, #db2777 80%, #f43f5e 100%)", // Sunset orange/purple
    "linear-gradient(180deg, #020617 0%, #0f172a 60%, #1e1b4b 100%)", // Deep Starry Space
  ];

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black flex items-center justify-center train-camera-vibrate select-none">
      
      {/* 1. SCENERY BACKGROUND (Fills entire screen behind the window mask) */}
      <motion.div 
        className="absolute inset-0 z-0 overflow-hidden"
        animate={{ background: skyBackgrounds[currentStop] }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        {/* Starry background layer */}
        <div 
          className="absolute inset-0 starry-bg transition-opacity duration-1000" 
          style={{ opacity: currentStop >= 1 ? 0.35 : 0 }}
        />

        {/* Parallax Layer 1: Clouds (Moving slow) */}
        <div className="absolute inset-0 z-1 pointer-events-none opacity-40">
          <div className="flex w-[200%] h-full scenery-clouds-layer">
            <svg className="w-1/2 h-full" viewBox="0 0 1000 500" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 100 Q150 70 200 100 Q250 70 300 100 L300 200 L100 200 Z" fill="white" opacity="0.25" />
              <path d="M500 150 Q560 110 620 150 Q680 110 740 150 L740 250 L500 250 Z" fill="white" opacity="0.15" />
              <path d="M800 80 Q840 50 880 80 Q920 50 960 80 L960 180 L800 180 Z" fill="white" opacity="0.3" />
            </svg>
            <svg className="w-1/2 h-full" viewBox="0 0 1000 500" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 100 Q150 70 200 100 Q250 70 300 100 L300 200 L100 200 Z" fill="white" opacity="0.25" />
              <path d="M500 150 Q560 110 620 150 Q680 110 740 150 L740 250 L500 250 Z" fill="white" opacity="0.15" />
              <path d="M800 80 Q840 50 880 80 Q920 50 960 80 L960 180 L800 180 Z" fill="white" opacity="0.3" />
            </svg>
          </div>
        </div>

        {/* Parallax Layer 2: Far Mountains (Moving moderate) */}
        <div className="absolute inset-0 z-2 pointer-events-none">
          <div className="flex w-[200%] h-full items-end scenery-mountains-layer">
            <svg className="w-1/2 h-[55%] -mb-1" viewBox="0 0 1000 400" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 400 L180 180 L320 280 L520 120 T720 280 L850 200 L1000 400 Z" fill="#2d4052" opacity="0.8" />
            </svg>
            <svg className="w-1/2 h-[55%] -mb-1" viewBox="0 0 1000 400" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 400 L180 180 L320 280 L520 120 T720 280 L850 200 L1000 400 Z" fill="#2d4052" opacity="0.8" />
            </svg>
          </div>
        </div>

        {/* Parallax Layer 3: Hills & Ridges (Moving medium-fast) */}
        <div className="absolute inset-0 z-3 pointer-events-none">
          <div className="flex w-[200%] h-full items-end scenery-mountains-layer" style={{ animationDuration: "18s" }}>
            <svg className="w-1/2 h-[42%] -mb-1" viewBox="0 0 1000 300" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 300 Q150 140 350 240 T750 170 T1000 300 Z" fill="#1b2836" />
            </svg>
            <svg className="w-1/2 h-[42%] -mb-1" viewBox="0 0 1000 300" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 300 Q150 140 350 240 T750 170 T1000 300 Z" fill="#1b2836" />
            </svg>
          </div>
        </div>

        {/* Parallax Layer 4: Foreground Passing Trees (Moving very fast) */}
        <div className="absolute inset-0 z-4 pointer-events-none">
          <div className="flex w-[200%] h-full items-end scenery-trees-layer">
            <svg className="w-1/2 h-[32%] -mb-2" viewBox="0 0 1000 200" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 200 L50 130 L70 150 L120 110 L150 140 L210 90 L260 130 L320 80 L380 140 L450 95 L500 120 L580 85 L650 130 L720 90 L790 125 L840 100 L900 130 L950 85 L1000 200 Z" fill="#0d141c" />
            </svg>
            <svg className="w-1/2 h-[32%] -mb-2" viewBox="0 0 1000 200" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 200 L50 130 L70 150 L120 110 L150 140 L210 90 L260 130 L320 80 L380 140 L450 95 L500 120 L580 85 L650 130 L720 90 L790 125 L840 100 L900 130 L950 85 L1000 200 Z" fill="#0d141c" />
            </svg>
          </div>
        </div>
      </motion.div>

      {/* 2. FULLSCREEN METALLIC TRAIN COMPARTMENT OVERLAY (Masked windows layout) */}
      <svg 
        className="absolute inset-0 w-full h-full object-cover z-10 pointer-events-none" 
        viewBox="0 0 1920 1080" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Mask that cuts out the 3 window frames */}
          <mask id="train-window-mask">
            {/* White covers the entire canvas (solid walls) */}
            <rect width="1920" height="1080" fill="white" />
            
            {/* Black cutouts represent the transparent windows */}
            {/* Main Center Window */}
            <rect x="360" y="50" width="1200" height="920" rx="180" ry="180" fill="black" />
            {/* Left Window (cut off by edge) */}
            <rect x="-350" y="80" width="600" height="860" rx="150" ry="150" fill="black" />
            {/* Right Window (cut off by edge) */}
            <rect x="1670" y="80" width="600" height="860" rx="150" ry="150" fill="black" />
          </mask>

          {/* Gradients for metallic reflections */}
          <linearGradient id="metallic-gradient" x1="0" y1="0" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1e3335" />
            <stop offset="40%" stopColor="#2c4b4d" />
            <stop offset="70%" stopColor="#1c3032" />
            <stop offset="100%" stopColor="#0f1b1c" />
          </linearGradient>
        </defs>

        {/* Train Wall Plate */}
        <rect 
          width="1920" 
          height="1080" 
          fill="url(#metallic-gradient)" 
          mask="url(#train-window-mask)" 
        />

        {/* Window Frames (Inner borders) */}
        {/* Center Frame */}
        <rect x="360" y="50" width="1200" height="920" rx="180" ry="180" fill="none" stroke="#0e1719" strokeWidth="24" />
        <rect x="372" y="62" width="1176" height="896" rx="168" ry="168" fill="none" stroke="#2a4548" strokeWidth="4" />

        {/* Left Frame */}
        <rect x="-350" y="80" width="600" height="860" rx="150" ry="150" fill="none" stroke="#0e1719" strokeWidth="24" />
        <rect x="-338" y="92" width="576" height="836" rx="138" ry="138" fill="none" stroke="#2a4548" strokeWidth="4" />

        {/* Right Frame */}
        <rect x="1670" y="80" width="600" height="860" rx="150" ry="150" fill="none" stroke="#0e1719" strokeWidth="24" />
        <rect x="1682" y="92" width="576" height="836" rx="138" ry="138" fill="none" stroke="#2a4548" strokeWidth="4" />

        {/* Screws/Rivets Details around Center Window */}
        <circle cx="960" cy="38" r="6" fill="#4d6f73" stroke="#0e1719" strokeWidth="2" />
        <circle cx="660" cy="42" r="6" fill="#4d6f73" stroke="#0e1719" strokeWidth="2" />
        <circle cx="1260" cy="42" r="6" fill="#4d6f73" stroke="#0e1719" strokeWidth="2" />
        <circle cx="348" cy="300" r="6" fill="#4d6f73" stroke="#0e1719" strokeWidth="2" />
        <circle cx="1572" cy="300" r="6" fill="#4d6f73" stroke="#0e1719" strokeWidth="2" />
        <circle cx="348" cy="600" r="6" fill="#4d6f73" stroke="#0e1719" strokeWidth="2" />
        <circle cx="1572" cy="600" r="6" fill="#4d6f73" stroke="#0e1719" strokeWidth="2" />
        <circle cx="660" cy="982" r="6" fill="#4d6f73" stroke="#0e1719" strokeWidth="2" />
        <circle cx="960" cy="982" r="6" fill="#4d6f73" stroke="#0e1719" strokeWidth="2" />
        <circle cx="1260" cy="982" r="6" fill="#4d6f73" stroke="#0e1719" strokeWidth="2" />

        {/* Compartment Seats (Rust brown textures peeking in from bottom corners) */}
        {/* Left Seat */}
        <path d="M 0 850 C 120 850, 160 880, 180 1080 L 0 1080 Z" fill="#6d3a2b" stroke="#3c1c13" strokeWidth="6" />
        <path d="M 0 880 C 100 880, 130 910, 150 1080 Z" fill="#804737" />

        {/* Right Seat */}
        <path d="M 1920 850 C 1800 850, 1760 880, 1740 1080 L 1920 1080 Z" fill="#6d3a2b" stroke="#3c1c13" strokeWidth="6" />
        <path d="M 1920 880 C 1820 880, 1790 910, 1770 1080 Z" fill="#804737" />
      </svg>

      {/* Glass Reflections & Light Glares Overlay */}
      <div 
        className="absolute inset-0 z-20 pointer-events-none opacity-40 mix-blend-screen"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 45%, rgba(255,255,255,0.05) 55%, rgba(255,255,255,0) 100%)",
        }}
      />
      <div className="absolute inset-0 z-20 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.85)]" />

      {/* 3. MAIN SCENE CONTENT PANEL (Peeks through center window transparent bounds) */}
      <div className="absolute inset-0 z-30 flex items-center justify-center p-6 md:p-12 overflow-hidden bg-black/5">
        <div className="w-full max-w-4xl h-[70vh] flex items-center justify-center pointer-events-auto">
          {children}
        </div>
      </div>

    </div>
  );
}
