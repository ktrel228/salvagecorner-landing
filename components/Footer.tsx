"use client";

import { Zap } from "lucide-react";

const techStack = [
  "Flutter",
  "FastAPI",
  "Python",
  "Scrapy",
  "MongoDB",
  "Redis",
  "Docker",
  "Firebase",
  "Nginx",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-800/60">
      {/* Top divider glow */}
      <div className="section-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Logo and tagline */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Salvage<span className="text-accent">Corner</span>
            </span>
          </div>
          <p className="text-slate-400 text-sm max-w-lg mx-auto">
            The smartest way to buy salvage and insurance vehicles from US
            auctions. Built for dealers, repair shops, and individual buyers
            across West Africa and beyond.
          </p>
        </div>

        {/* Tech Stack */}
        <div className="text-center mb-10">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-4">
            Built With {" \u2014 "}by{" "}
            <span className="text-accent font-medium">Kouami</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center bg-slate-900/80 border border-slate-800/60 rounded-full px-3 py-1 text-xs font-medium text-slate-400"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Coming Soon Badge */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-5 py-2 text-sm font-semibold text-accent">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            Coming 2026
          </span>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800/40 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              &copy; {new Date().getFullYear()} Salvage Corner. All rights
              reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
