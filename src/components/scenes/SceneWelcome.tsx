"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Magnetic from "../ui/Magnetic";
import confetti from "canvas-confetti";

export default function SceneWelcome() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Trigger congratulations confetti
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#2d4a4d", "#ffffff", "#804737"],
    });

    alert(`Successfully joined waitlist with: ${email}`);
    setEmail("");
  };

  return (
    <div className="flex flex-col items-center justify-center text-center max-w-3xl mx-auto h-full text-white relative z-30 px-6">
      
      {/* 10K+ Subscribed Badge (Glass Pill) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="px-4 py-1.5 rounded-full bg-white/5 border border-white/8 backdrop-blur-md text-[9px] font-mono tracking-widest text-gray-300 uppercase mb-6 shadow-sm select-none"
      >
        bison.automates // Thanuj Kumar Maligi
      </motion.div>

      {/* Main Title (Focus in a Constantly Distracted World) */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight leading-[1.1] text-white max-w-2xl select-none"
      >
        Focus in a Constantly Distracted World
      </motion.h1>

      {/* Subdescription */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 0.7, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="text-xs md:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed mt-5 font-light select-none"
      >
        Cut through the noise of notifications, endless feeds, and constant interruptions. Learn how to reclaim your attention and do meaningful work that truly matters.
      </motion.p>

      {/* Email Input Bar / Join Waitlist */}
      <motion.form
        onSubmit={handleSubscribe}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.55 }}
        className="flex items-center bg-white/5 border border-white/10 rounded-full p-1.5 max-w-md w-full mx-auto backdrop-blur-md mt-9 shadow-lg group hover:border-white/20 transition-all duration-300"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="bg-transparent border-none text-white text-xs px-4 py-2 flex-grow outline-none placeholder:text-gray-500 font-light"
        />
        <Magnetic>
          <button
            type="submit"
            className="bg-white text-black font-semibold text-xs px-6 py-2.5 rounded-full hover:scale-103 active:scale-97 transition-all duration-300 cursor-pointer shadow-md select-none"
          >
            Join Waitlist
          </button>
        </Magnetic>
      </motion.form>
      
    </div>
  );
}
