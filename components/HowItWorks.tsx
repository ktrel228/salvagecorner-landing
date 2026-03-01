"use client";

import { Search, Gavel, Truck } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Search Inventory",
    description:
      "Browse 15,000+ vehicles with powerful filters. Search by make, model, damage type, title status, location, and more.",
  },
  {
    icon: Gavel,
    number: "02",
    title: "Place Your Bid",
    description:
      "Set your maximum bid and our proxy system handles the rest. We bid on your behalf at the live IAAI auction — no need to attend.",
  },
  {
    icon: Truck,
    number: "03",
    title: "Secure Your Vehicle",
    description:
      "Win the auction and we coordinate everything. Pay securely with mobile money or bank transfer, and track your vehicle to delivery.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="animate-fade-in-up inline-flex items-center gap-2 bg-slate-800/60 border border-slate-700/50 rounded-full px-4 py-1.5 mb-6">
            <span className="text-xs font-medium text-accent tracking-wide uppercase">
              Simple Process
            </span>
          </div>
          <h2 className="animate-fade-in-up animation-delay-100 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="animate-fade-in-up animation-delay-200 text-lg text-slate-400 max-w-2xl mx-auto">
            From search to delivery, we make buying salvage vehicles
            straightforward and transparent.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const delayClass = `animation-delay-${(i + 3) * 100}`;
            return (
              <div key={step.number} className="relative group">
                {/* Connector line (desktop only) */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[calc(50%+60px)] w-[calc(100%-120px)] h-px bg-gradient-to-r from-accent/30 to-accent/10" />
                )}

                <div
                  className={`animate-fade-in-up ${delayClass} card-hover relative bg-slate-900/50 border border-slate-800/60 rounded-2xl p-8 text-center`}
                >
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                    STEP {step.number}
                  </div>

                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-800/80 border border-slate-700/50 rounded-2xl mb-6 mt-2 group-hover:border-accent/40 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-accent" strokeWidth={1.8} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
