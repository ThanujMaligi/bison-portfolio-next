"use client";

import React from "react";
import Tilt from "../ui/Tilt";
import Magnetic from "../ui/Magnetic";
import { ExternalLink, ArrowUpRight } from "lucide-react";

export default function ProjectsSection() {
  const projects = [
    {
      title: "Smart Traffic Operating System",
      category: "Computer Vision / Multithreading / OS",
      desc: "Fine-tuned a domain-specific YOLOv11-S model on the IISc UVH-26 Indian traffic dataset, achieving robust classification at 28 FPS. Built a multithreaded Pygame simulation engine managing four traffic streams with adaptive occupancy-aware MLFQ signal scheduling.",
      tech: ["Python", "OpenCV", "PyTorch", "YOLOv8/v11", "Pygame"],
      github: "https://github.com/ThanujMaligi/Traffic-Flow-Simulation-Using-OS-Based-Algorithms",
      live: "https://github.com/ThanujMaligi/Traffic-Flow-Simulation-Using-OS-Based-Algorithms",
      image: "https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Financial Document Auditor & Reconciliation",
      category: "n8n Workflow Automation / AI Integration",
      desc: "Developed an end-to-end invoice auditing system triggered by email attachments that processes supplier invoices. Utilized GPT-4o structured output schemas to extract items, validating them against active purchase orders with custom Slack Interactive Block approval gates.",
      tech: ["n8n", "Python", "OpenAI API", "QuickBooks", "Xero", "AWS S3"],
      github: "https://github.com/ThanujMaligi",
      live: "https://github.com/ThanujMaligi",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Nexus: Network Resilience & Routing Simulator",
      category: "TypeScript / Graph Algorithms",
      desc: "Engineered a graph-based simulator implementing A*, BFS, and Tarjan's Algorithm for dynamic network topologies. Built an interactive geospatial dashboard featuring failure injection, resilience scoring, and route optimization, reducing rerouting times by 40%.",
      tech: ["Next.js", "TypeScript", "A*", "BFS", "Graph Algorithms"],
      github: "https://github.com/ThanujMaligi/Nexus-Global-Network-Resilience-Simulation",
      live: "https://github.com/ThanujMaligi/Nexus-Global-Network-Resilience-Simulation",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Autonomous Price Intelligence Crawler",
      category: "n8n Web Scraping / LLM Reporting",
      desc: "Programmed a distributed scraping routine in n8n and Puppeteer to monitor competitor pricing adjustments weekly. Fed raw scraping data into Google Gemini to write executive newsletters and distribute reports via SendGrid.",
      tech: ["n8n", "Puppeteer", "Gemini Pro", "Supabase", "SendGrid"],
      github: "https://github.com/ThanujMaligi",
      live: "https://github.com/ThanujMaligi",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section id="sound" className="py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <span className="text-xs font-mono tracking-widest text-gray-500 uppercase">
            02 // Highlighted Work
          </span>
          <h2 className="font-heading font-extrabold text-4xl md:text-5xl">
            Featured Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-4">
          {projects.map((project, idx) => (
            <div key={idx} className="flex flex-col gap-6">
              <Tilt className="h-full">
                {/* Custom Card container with animated border sweep */}
                <div className="animated-border rounded-3xl p-[1px] h-full shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                  <div className="animated-border-inner rounded-[23px] overflow-hidden p-6 md:p-8 flex flex-col gap-6 h-full">
                    
                    {/* Zoomable Project Cover Image */}
                    <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/5 group">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-90 group-hover:brightness-100"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <ArrowUpRight className="w-8 h-8 text-white scale-75 group-hover:scale-100 transition-transform duration-300" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col gap-3 flex-grow">
                      <span className="text-[10px] font-mono tracking-widest uppercase text-gray-500">
                        {project.category}
                      </span>
                      <h3 className="font-heading font-bold text-xl md:text-2xl text-white">
                        {project.title}
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed font-light">
                        {project.desc}
                      </p>
                    </div>

                    {/* Tech Stacks */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className="text-[9px] font-mono tracking-widest uppercase bg-white/5 border border-white/8 px-2.5 py-1 rounded-md text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-4 border-t border-white/5 pt-6 mt-2">
                      <Magnetic>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-gray-400 hover:text-white cursor-pointer"
                        >
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                            <path d="M9 18c-4.51 2-5-2-7-2" />
                          </svg> Github
                        </a>
                      </Magnetic>
                      <Magnetic>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-gray-400 hover:text-white cursor-pointer"
                        >
                          <ExternalLink className="w-4 h-4" /> Live Demo
                        </a>
                      </Magnetic>
                    </div>

                  </div>
                </div>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
