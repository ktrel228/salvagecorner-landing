"use client";

import { ArrowRight, Car, RefreshCw, CreditCard } from "lucide-react";

const stats = [
  { value: "15,000+", label: "Vehicles" },
  { value: "Daily", label: "Updates" },
  { value: "6+", label: "Payment Methods" },
  { value: "24/7", label: "Platform Access" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 hero-pattern" />
      <div className="absolute inset-0 hero-grid" />

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-accent/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-accent/3 rounded-full blur-[120px]" />

      {/* Geometric accent lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-accent/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 bg-slate-800/60 border border-slate-700/50 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs font-medium text-slate-300 tracking-wide uppercase">
              Live Auctions from IAAI
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up animation-delay-100 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
            Find Your Next Vehicle.{" "}
            <span className="gradient-text">Bid Smart.</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-in-up animation-delay-200 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Browse thousands of salvage and insurance vehicles from US auctions.
            Set your maximum bid and we handle the rest — from bidding to
            delivery.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-in-up animation-delay-300 flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#"
              className="btn-glow group inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold text-lg px-8 py-4 rounded-xl transition-colors duration-200"
            >
              Explore Inventory
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-200"
            >
              Learn More
            </a>
          </div>

          {/* Feature pills */}
          <div className="animate-fade-in-up animation-delay-400 flex flex-wrap items-center justify-center gap-3 mb-16">
            <span className="inline-flex items-center gap-2 bg-slate-800/40 border border-slate-700/30 rounded-full px-4 py-2 text-sm text-slate-300">
              <Car className="w-4 h-4 text-accent" />
              All Vehicle Types
            </span>
            <span className="inline-flex items-center gap-2 bg-slate-800/40 border border-slate-700/30 rounded-full px-4 py-2 text-sm text-slate-300">
              <RefreshCw className="w-4 h-4 text-accent" />
              Auto Proxy Bidding
            </span>
            <span className="inline-flex items-center gap-2 bg-slate-800/40 border border-slate-700/30 rounded-full px-4 py-2 text-sm text-slate-300">
              <CreditCard className="w-4 h-4 text-accent" />
              Mobile Money Payments
            </span>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="animate-fade-in-up animation-delay-500 max-w-3xl mx-auto">
          <div className="bg-slate-900/80 border border-slate-800/60 rounded-2xl p-6 backdrop-blur-sm">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`text-center animate-count-up animation-delay-${(i + 5) * 100}`}
                >
                  <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
    </section>
  );
}
