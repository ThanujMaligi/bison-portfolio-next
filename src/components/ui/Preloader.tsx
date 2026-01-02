"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

const loadingTexts = [
  "Firing BISON Engine...",
  "Loading Acoustic Architectures...",
  "Calibrating Interface Matrices...",
  "Syncing Neural Nodes...",
  "Departing Stop 0: Welcome Site...",
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    // Increment progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4; // increment by 4 to 12
      });
    }, 120);

    // Swap text message
    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev < loadingTexts.length - 1 ? prev + 1 : prev));
    }, 900);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 600);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 bg-black z-[99999] flex flex-col items-center justify-center p-6 select-none"
    >
      <div className="max-w-md w-full flex flex-col gap-6 text-center">
        {/* Logo Symbol */}
        <div className="flex justify-center items-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-full border-4 border-white relative animate-pulse">
            <div className="absolute -top-[5px] left-0 right-0 h-[3px] bg-white rounded-full"></div>
          </div>
          <span className="font-heading font-extrabold text-xl tracking-wider">BISŌN</span>
        </div>

        {/* Text Loader */}
        <div className="h-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={textIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 0.6 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-xs font-mono tracking-widest uppercase text-gray-400"
            >
              {loadingTexts[textIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Bar progress */}
        <div className="w-full h-[2px] bg-white/5 rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-white relative"
            style={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ ease: "easeOut", duration: 0.2 }}
          />
        </div>

        {/* Percent label */}
        <span className="font-mono text-[10px] tracking-widest text-gray-500">
          {Math.min(progress, 100)}% LOADED
        </span>
      </div>
    </motion.div>
  );
}
