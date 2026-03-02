"use client";

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

/**
 * HotelHero Component
 * Builds the Hotel Ganga Regency hero section with a specific design:
 * 1. Reduced image height to make the text the primary focus.
 * 2. Gradient masking that overlays the bottom of the image, allowing the
 * white-colored text to be clearly displayed over the transitioned area.
 * 3. A responsive, single-file Next.js structure.
 */
export default function HotelHero() {
  return (
    <section className="w-full bg-white relative">
      {/* 1. Background Image Container with Reduced Height
         - md:h-[50vh] specifies the reduced image height for medium screens and up,
           balancing visibility of the exterior with the prominence of the text.
         - h-[40vh] is the even more compact height for mobile devices.
      */}
      <div className="relative h-[40vh] w-full md:h-[50vh] overflow-hidden">
        {/* The Exterior Image with full object-cover and priority loading for performance. */}
        <Image
          src="/images/mainbanner1.png" // Replace with your actual image path
          alt="Hotel Ganga Regency Exterior"
          fill
          className="object-cover object-center"
          priority
        />
        
        {/* 2. Gradient Masking Overlay
          - 'from-transparent via-transparent to-white' creates a mask
            that is transparent on top and fades to pure white at the bottom.
          - 'absolute inset-0' covers the entire image container.
          - This mask creates a seamless transition area at the bottom of the image,
            over which the text can be positioned for clear visibility on a white background.
        */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" />
      </div>

      {/* 3. Content Area with Gradient Masking Integration
        - Use of negative top margin '-mt-20' md:'-mt-24' pulls the text content UP
          to sit directly over the gradient mask area created in step 2.
        - This places the text over the "fade-to-white" region, fulfilling the
          requirement to have the text on a fully white color-transitioned area.
        - The absolute positioning 'absolute -top-20' with 'z-10' and full-width layout
          ensures it's positioned correctly and above the gradient mask.
      */}
      <div className="relative -mt-20 flex flex-col items-center px-6 pb-20 text-center md:-mt-24 lg:-mt-32 z-10">
        
        {/* 4. Text Content - Hotel Ganga Regency
          - Uses a serif font (configured in tailwind.config.ts) for a premium feel.
          - Wide letter spacing 'tracking-[0.2em]' adds elegance.
          - Responsive text sizing: 'text-3xl' on mobile, up to 'text-5xl' for clear visibility.
        */}
        <h1 className="max-w-4xl font-serif text-3xl tracking-[0.2em] text-stone-900 sm:text-4xl md:text-5xl uppercase">
          Hotel Ganga Regency
        </h1>

        {/* 5. Explore Button
          - Styled as a sleek, compact call-to-action on a light background.
          - Minimal hard-coding of colors using stone-100/200.
          - Group hover effect adds a slight translate-x to the arrow for interactivity.
        */}
        <div className="mt-10">
          <button className="group flex items-center gap-2 rounded-sm bg-stone-100 px-10 py-3 text-xs font-semibold tracking-[0.2em] text-stone-800 transition-all hover:bg-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2">
            EXPLORE
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* 6. Tagline Text
          - Positioned for prominence with balanced margin-top.
          - Clear, dark stone color for high readability.
        */}
        <p className="mt-10 max-w-2xl text-sm font-light leading-relaxed tracking-wide text-stone-600 md:text-base">
          Experience luxury, comfort, and exceptional service in the heart of the city
        </p>
      </div>
    </section>
  );
}