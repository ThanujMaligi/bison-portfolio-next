"use client";

import React, { useEffect, useState, useRef } from "react";
import { useMousePosition } from "@/hooks/useMousePosition";

export default function CustomCursor() {
  const mouse = useMousePosition();
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  // Custom cursor position with inertia
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  
  // Keep coordinates with inertia
  const positionRef = useRef({ x: 0, y: 0 });
  const requestRef = useRef<number | null>(null);

  useEffect(() => {
    // Show cursor when mouse starts moving
    const handleMouseMove = () => {
      setIsVisible(true);
      window.removeEventListener("mousemove", handleMouseMove);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useEffect(() => {
    // Add hover listeners to links and buttons
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.closest("a") || 
        target.closest("button") ||
        target.closest(".interactive-hover")
      ) {
        setIsHovered(true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.closest("a") || 
        target.closest("button") ||
        target.closest(".interactive-hover")
      ) {
        setIsHovered(false);
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  useEffect(() => {
    // Animation loop for smooth trailing ring cursor
    const animateCursor = () => {
      const ring = ringRef.current;
      const dot = dotRef.current;
      if (!ring || !dot) {
        requestRef.current = requestAnimationFrame(animateCursor);
        return;
      }

      // Smooth lag effect: currentPos + (targetPos - currentPos) * ease
      positionRef.current.x += (mouse.x - positionRef.current.x) * 0.12;
      positionRef.current.y += (mouse.y - positionRef.current.y) * 0.12;

      ring.style.left = `${positionRef.current.x}px`;
      ring.style.top = `${positionRef.current.y}px`;
      
      // Instant dot cursor
      dot.style.left = `${mouse.x}px`;
      dot.style.top = `${mouse.y}px`;

      requestRef.current = requestAnimationFrame(animateCursor);
    };

    requestRef.current = requestAnimationFrame(animateCursor);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [mouse]);

  if (!isVisible) return null;

  return (
    <>
      <div 
        ref={ringRef} 
        className={`glow-cursor hidden md:block ${isHovered ? "glow-cursor-hover" : ""}`}
      />
      <div 
        ref={dotRef} 
        className="glow-cursor-dot hidden md:block" 
      />
    </>
  );
}
