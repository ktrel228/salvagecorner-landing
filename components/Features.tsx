"use client";

import {
  Database,
  Radio,
  Smartphone,
  ShieldCheck,
  Filter,
  Bell,
  Wallet,
  FileSearch,
} from "lucide-react";

const features = [
  {
    icon: Database,
    title: "15,000+ Vehicles, Updated Daily",
    description:
      "Live data aggregated from IAAI — sedans, SUVs, trucks, motorcycles, and heavy equipment. Filter by damage type, title status, run-and-drive condition, and more.",
    highlights: [
      { icon: Filter, label: "Advanced Filters" },
      { icon: Radio, label: "Live Data Feed" },
    ],
  },
  {
    icon: Radio,
    title: "Proxy Bidding Made Simple",
    description:
      "Set your maximum bid and walk away. Our system automatically bids on your behalf at the live auction, incrementally — ensuring you never overpay.",
    highlights: [
      { icon: Bell, label: "Real-Time Alerts" },
      { icon: ShieldCheck, label: "Bid Protection" },
    ],
  },
  {
    icon: Smartphone,
    title: "Pay Your Way",
    description:
      "Pay in USD, XOF, XAF, GHS, NGN, or KES. We support Orange Money, MTN Money, M-Pesa, Airtel Money, Moov Money, and bank transfers.",
    highlights: [
      { icon: Wallet, label: "Multi-Currency" },
      { icon: ShieldCheck, label: "Secure Payments" },
    ],
  },
  {
    icon: FileSearch,
    title: "Know Before You Bid",
    description:
      "Every listing includes detailed damage reports, high-resolution photos, VIN decoding, fee calculators, and expert recommendations to help you decide.",
    highlights: [
      { icon: FileSearch, label: "VIN Decoding" },
      { icon: ShieldCheck, label: "Damage Reports" },
    ],
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="animate-fade-in-up inline-flex items-center gap-2 bg-slate-800/60 border border-slate-700/50 rounded-full px-4 py-1.5 mb-6">
            <span className="text-xs font-medium text-accent tracking-wide uppercase">
              Platform Features
            </span>
          </div>
          <h2 className="animate-fade-in-up animation-delay-100 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Everything You Need to{" "}
            <span className="gradient-text">Win</span>
          </h2>
          <p className="animate-fade-in-up animation-delay-200 text-lg text-slate-400 max-w-2xl mx-auto">
            A complete toolkit built for serious buyers. Research, bid, pay, and
            track — all in one platform.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            const delayClass = `animation-delay-${(i + 3) * 100}`;
            return (
              <div
                key={feature.title}
                className={`animate-fade-in-up ${delayClass} card-hover group bg-slate-900/50 border border-slate-800/60 rounded-2xl p-8`}
              >
                {/* Icon and Title Row */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent/10 border border-accent/20 rounded-xl flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                    <Icon
                      className="w-6 h-6 text-accent"
                      strokeWidth={1.8}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Highlight Pills */}
                <div className="flex flex-wrap gap-2 mt-4 ml-16">
                  {feature.highlights.map((h) => {
                    const HIcon = h.icon;
                    return (
                      <span
                        key={h.label}
                        className="inline-flex items-center gap-1.5 bg-slate-800/60 border border-slate-700/40 rounded-full px-3 py-1 text-xs font-medium text-slate-300"
                      >
                        <HIcon className="w-3.5 h-3.5 text-accent" />
                        {h.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
