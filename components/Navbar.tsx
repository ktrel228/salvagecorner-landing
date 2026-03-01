"use client";

import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-shadow duration-300">
              <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Salvage<span className="text-accent">Corner</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#how-it-works"
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200"
            >
              How It Works
            </a>
            <a
              href="#features"
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200"
            >
              Features
            </a>
            <a
              href="#vehicles"
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200"
            >
              Vehicle Types
            </a>
            <a
              href="#hero"
              className="btn-glow inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors duration-200"
            >
              Explore Inventory
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-slate-400 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-xl border-t border-slate-800/50 animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            <a
              href="#how-it-works"
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-slate-300 hover:text-white py-2"
            >
              How It Works
            </a>
            <a
              href="#features"
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-slate-300 hover:text-white py-2"
            >
              Features
            </a>
            <a
              href="#vehicles"
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-slate-300 hover:text-white py-2"
            >
              Vehicle Types
            </a>
            <a
              href="#hero"
              onClick={() => setMobileOpen(false)}
              className="block bg-accent hover:bg-accent-dark text-white text-sm font-semibold px-5 py-2.5 rounded-lg text-center transition-colors duration-200 mt-2"
            >
              Explore Inventory
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
