// app/page.tsx
"use client";
import { useState } from 'react';
import RoomCard from './RoomCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ROOMS = [
  {
    id: 1,
    title: "Standard",
    guests: 2,
    image: "/images/R01.jpg", // Replace with your image paths
    description: "Cozy and functional rooms perfect for short stays.",
    amenities: ["Twin Bed", "Free Wi-Fi", "Work Desk"]
  },
  {
    id: 2,
    title: "Deluxe",
    guests: 3,
    image: "/images/R02.jpg",
    description: "Enhanced space with premium interiors.",
    amenities: ["Queen Bed", "Mini Fridge", "City View"]
  },
  {
    id: 3,
    title: "Executive",
    guests: 3,
    image: "/images/R03.jpg",
    description: "Executive Rooms offer space and refinement for the discerning guest.",
    amenities: ["King Bed", "Nespresso Machine", "River View", "24-Hour Service"]
  }
];

export default function AccommodationPage() {
  const [expandedId, setExpandedId] = useState<number | null>(3);

  return (
    <main className="min-h-screen bg-[#E9E2D0] py-16 px-4 font-serif">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <div className="flex flex-col items-center mb-4">
          <span className="text-2xl uppercase tracking-[0.3em] text-gray-800">Accommodation</span>
          <div className="w-48 h-[1px] bg-gray-400 mt-2 relative">
             <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-5xl text-gray-900 mb-4">Experience Comfort In Every Stay</h1>
        <p className="text-gray-700 max-w-2xl mx-auto text-lg">
          Choose From Our Thoughtfully Designed Rooms Tailored For Business, Family, And Leisure Travelers.
        </p>
      </div>

      <div className="relative flex items-center justify-center gap-8 max-w-6xl mx-auto">
        {/* Navigation Buttons */}
        <button title="Previous" className="hidden md:flex absolute -left-12 bg-white p-3 rounded-full shadow-md hover:bg-gray-50">
          <ChevronLeft size={20} />
        </button>

        <div className="flex flex-wrap justify-center items-start gap-6">
          {ROOMS.map((room) => (
            <RoomCard
              key={room.id}
              {...room}
              isExpanded={expandedId === room.id}
              onToggle={() => setExpandedId(expandedId === room.id ? null : room.id)}
            />
          ))}
        </div>

        <button title="Next" className="hidden md:flex absolute -right-12 bg-white p-3 rounded-full shadow-md hover:bg-gray-50">
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="mt-16 flex justify-center">
        <button className="border border-gray-500 px-8 py-3 rounded-xl hover:bg-gray-800 hover:text-white transition-all duration-300">
          View All Rooms
        </button>
      </div>
    </main>
  );
}