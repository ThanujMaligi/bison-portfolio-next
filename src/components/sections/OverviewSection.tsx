"use client";

import React, { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

interface CounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

function AnimatedCounter({ value, suffix = "", duration = 1.5 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const stepTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-heading font-extrabold text-5xl md:text-6xl text-white">
      {count}
      {suffix}
    </span>
  );
}

export default function OverviewSection() {
  return (
    <section id="overview" className="min-h-screen flex items-center justify-center py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Side Info */}
        <div className="flex flex-col gap-6">
          <span className="text-xs font-mono tracking-widest text-gray-500 uppercase">
            01 // Professional Overview
          </span>
          <h2 className="font-heading font-extrabold text-4xl md:text-5xl leading-tight">
            Intelligent Workflow Automation Built for Scale.
          </h2>
          <p className="text-gray-400 font-light leading-relaxed max-w-xl">
            At <strong>bison.automates</strong>, we design, deploy, and maintain high-performance AI automation pipelines for international enterprises. Led by <strong>Thanuj Kumar Maligi</strong>, we leverage n8n, Make.com, and custom Python/Node.js scripting to connect legacy systems with LLMs, saving clients thousands of hours in manual overhead.
          </p>
        </div>

        {/* Right Side Stats Grid */}
        <div className="grid grid-cols-2 gap-8 bg-white/3 border border-white/8 backdrop-blur-md p-8 md:p-12 rounded-3xl">
          <div className="flex flex-col gap-2">
            <AnimatedCounter value={4} suffix="+" />
            <span className="text-xs uppercase tracking-widest text-gray-500 font-medium">
              Years of Experience
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <AnimatedCounter value={30} suffix="+" />
            <span className="text-xs uppercase tracking-widest text-gray-500 font-medium">
              Active n8n Pipelines
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <AnimatedCounter value={70} suffix="%" />
            <span className="text-xs uppercase tracking-widest text-gray-500 font-medium">
              Average Task Latency Cut
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <AnimatedCounter value={85} suffix="%" />
            <span className="text-xs uppercase tracking-widest text-gray-500 font-medium">
              Process Runtime Savings
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
