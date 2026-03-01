"use client";

import { Car, Truck, Bike, Bus, Tractor, Container } from "lucide-react";

const vehicleTypes = [
  {
    icon: Car,
    name: "Sedans",
    description: "Economy to luxury sedans from all major manufacturers",
  },
  {
    icon: Truck,
    name: "SUVs",
    description: "Crossovers, mid-size, and full-size sport utility vehicles",
  },
  {
    icon: Truck,
    name: "Trucks",
    description: "Light-duty pickups, heavy-duty trucks, and commercial rigs",
  },
  {
    icon: Bike,
    name: "Motorcycles",
    description: "Sport bikes, cruisers, touring, and off-road motorcycles",
  },
  {
    icon: Bus,
    name: "Vans",
    description: "Passenger vans, cargo vans, and commercial transit vehicles",
  },
  {
    icon: Tractor,
    name: "Heavy Equipment",
    description: "Construction machinery, forklifts, and industrial vehicles",
  },
];

export default function VehicleTypes() {
  return (
    <section id="vehicles" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="animate-fade-in-up inline-flex items-center gap-2 bg-slate-800/60 border border-slate-700/50 rounded-full px-4 py-1.5 mb-6">
            <span className="text-xs font-medium text-accent tracking-wide uppercase">
              Browse by Category
            </span>
          </div>
          <h2 className="animate-fade-in-up animation-delay-100 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Every Type of{" "}
            <span className="gradient-text">Vehicle</span>
          </h2>
          <p className="animate-fade-in-up animation-delay-200 text-lg text-slate-400 max-w-2xl mx-auto">
            From daily drivers to heavy machinery — find exactly what you need
            across every category.
          </p>
        </div>

        {/* Vehicle Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {vehicleTypes.map((vehicle, i) => {
            const Icon = vehicle.icon;
            const delayClass = `animation-delay-${(i + 3) * 100}`;
            return (
              <div
                key={vehicle.name}
                className={`animate-fade-in-up ${delayClass} card-hover group relative bg-slate-900/50 border border-slate-800/60 rounded-2xl p-6 sm:p-8 text-center overflow-hidden`}
              >
                {/* Background gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-slate-800/80 border border-slate-700/50 rounded-2xl mb-4 group-hover:border-accent/40 group-hover:bg-slate-800 transition-all duration-300">
                    <Icon
                      className="w-7 h-7 sm:w-8 sm:h-8 text-accent"
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Name */}
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                    {vehicle.name}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {vehicle.description}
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
