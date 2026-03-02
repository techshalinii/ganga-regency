// components/RoomCard.tsx
"use client";
import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface RoomCardProps {
  title: string;
  guests: number;
  image: string;
  isExpanded?: boolean;
  description?: string;
  amenities?: string[];
  onToggle?: () => void;
}

export default function RoomCard({ 
  title, 
  guests, 
  image, 
  isExpanded, 
  description, 
  amenities, 
  onToggle 
}: RoomCardProps) {
  return (
    <div className={`bg-white rounded-[2rem] p-4 transition-all duration-500 shadow-sm ${isExpanded ? 'w-80' : 'w-72'}`}>
      <div className="relative h-64 overflow-hidden rounded-2xl group">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
          <div className="text-white">
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="text-sm opacity-80">{guests} Guests</p>
          </div>
          <button className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-white hover:text-black transition-colors">
            {isExpanded ? 'Book' : 'See Details'}
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center mt-4">
        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="py-4 text-xs text-gray-600 grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="leading-relaxed">{description}</p>
                </div>
                <div>
                  <span className="font-bold text-black block mb-1">Amenities</span>
                  <ul className="space-y-1 list-disc list-inside">
                    {amenities?.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <button 
          onClick={onToggle}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors mt-2"
        >
          {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </button>
      </div>
    </div>
  );
}