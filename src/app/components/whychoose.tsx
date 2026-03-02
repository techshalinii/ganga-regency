"use client";

import React from "react";
import { MapPin, Heart, Utensils, Sparkles } from "lucide-react";

// --- 1. DATA & TYPES ---
interface Feature {
  id: number;
  title: string;
  description: string;
  icon: "MapPin" | "Heart" | "Utensils" | "Sparkles";
}

const featuresData: Feature[] = [
  {
    id: 1,
    title: "Prime Location",
    description: "In the heart of Jamshedpur with easy access to business hubs, attractions, and transport.",
    icon: "MapPin",
  },
  {
    id: 2,
    title: "Warm Hospitality",
    description: "Attentive staff and personalized service to make every stay and event memorable.",
    icon: "Heart",
  },
  {
    id: 3,
    title: "Dining & Events",
    description: "Multiple dining options and versatile spaces for weddings, meetings, and celebrations.",
    icon: "Utensils",
  },
  {
    id: 4,
    title: "Comfort & Style",
    description: "Well-appointed rooms and modern amenities for business and leisure travelers.",
    icon: "Sparkles",
  },
];

const IconRenderer = ({ icon }: { icon: Feature["icon"] }) => {
  const props = { className: "w-6 h-6 text-yellow-600" };
  switch (icon) {
    case "MapPin": return <MapPin {...props} />;
    case "Heart": return <Heart {...props} className="w-6 h-6 text-red-500" fill="currentColor" />;
    case "Utensils": return <Utensils {...props} />;
    case "Sparkles": return <Sparkles {...props} />;
    default: return null;
  }
};

// --- 2. COMPONENT ---
export default function WhyChooseUs() {
  return (
    <section className="bg-background-primary py-16 px-6 md:px-12 text-[#1A1A1A] font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16 flex flex-col items-center">
          <header className="flex flex-col items-center mb-12 text-center">
          <h2 className="text-2xl md:text-3xl font-light  text-slate-800 uppercase">
            Why Choose US
          </h2>
          
          <div className="flex items-center w-full max-w-[180px] mt-3 ">
            <div className="h-[1px] bg-black flex-grow" />
            <div className="mx-3 rotate-45 w-1.5 h-1.5 bg-black" />
            <div className="h-[1px] bg-black flex-grow" />
          </div>
        </header>
          
          <h2 className="text-2xl md:text-4xl font-serif mb-4 ">
            From Location To Service And Amenities
          </h2>
          <p className="text-sm md:text-base opacity-75 max-w-2xl">
            Here&apos;s What Makes Ganga Regency The Right Choice For Your Stay And Events.
          </p>
        </div>

        {/* Responsive Grid Wrapper */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featuresData.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-xl p-8 flex flex-col items-center text-center shadow-md border border-black/5 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="mb-5 flex items-center justify-center p-3 bg-slate-50 rounded-full">
                <IconRenderer icon={item.icon} />
              </div>
              <h4 className="text-lg md:text-xl mb-3 border-b-2 border-black inline-block px-2 pb-1 uppercase tracking-tight">
                {item.title}
              </h4>
              <p className="text-sm md:text-base leading-relaxed text-black mt-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}