"use client";

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function HotelHero() {
  return (
    <section className="w-full bg-white relative">
      <div className="relative h-[35vh] w-full md:h-[50vh] overflow-hidden">
        <Image
          src="/images/mainbanner1.png" 
          alt="Hotel Ganga Regency Exterior"
          fill
          className="object-cover object-top" 
          priority
        />
        
        
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-50% via-transparent to-white" />
      </div>

      
      <div className="relative flex flex-col items-center px-6 pb-20 text-center z-10 -mt-12 md:-mt-16">
        
        <h1 className="mt-10 max-w-4xl font-serif text-2xl text-black sm:text-4xl md:text-4xl uppercase">
          Hotel Ganga Regency
        </h1>

        <div className="mt-10">
          
          <button className="group flex items-center gap-2 rounded-sm bg-foreground px-10 py-3 text-xs font-semibold tracking-[0.2em] text-black transition-all hover:bg-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2">
            EXPLORE
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <p className="mt-8 max-w-2xl text-sm font-light leading-relaxed tracking-wide text-black md:text-base">
          Experience luxury, comfort, and exceptional service in the heart of the city
        </p>
      </div>
    </section>
  );
}