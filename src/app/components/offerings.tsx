import React from 'react';
import Image from 'next/image';

// --- Types & Data ---
type Offering = {
  id: number;
  title: string;
  bgImage: string;
  logoImage: string;
  alt: string;
};

const offerings: Offering[] = [
  {
    id: 1,
    title: "Cava All Day Cafe",
    bgImage: "/images/img1.jpg",
    logoImage: "/images/cavalogo.png", 
    alt: "Cava Cafe",
  },
  {
    id: 2,
    title: "Cosmos Banquet Hall",
    bgImage: "/images/img2.jpg",
    logoImage: "/images/cosmoslogo.png",
    alt: "Cosmos Banquet",
  },
  {
    id: 3,
    title: "Gossip Resto Bar",
    bgImage: "/images/img3.jpg",
    logoImage: "/images/gossiplogo.png",
    alt: "Gossip Resto Bar",
  }
];

export default function OfferingsSection() {
  return (
    <section className="w-full bg-white pb-12 px-4 md:px-6">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Header Section */}
        <header className="flex flex-col items-center mb-12 text-center">
          <h2 className="text-2xl md:text-3xl font-light  text-slate-800 uppercase">
            Our Offerings
          </h2>
          
          <div className="flex items-center w-full max-w-[180px] mt-3 ">
            <div className="h-[1px] bg-black flex-grow" />
            <div className="mx-3 rotate-45 w-1.5 h-1.5 bg-black" />
            <div className="h-[1px] bg-black flex-grow" />
          </div>
        </header>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 w-full">
          {offerings.map((item) => (
            <div key={item.id} className="group flex flex-col items-center">
              
              
              <div className="relative w-full aspect-video md:aspect-[16/10] overflow-hidden rounded-sm">
                <Image
                  src={item.bgImage}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Gradient Fade */}
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-100" />
              </div>

              
              <div className="relative -mt-8 md:-mt-10 z-20">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-zinc-900 shadow-md flex items-center justify-center overflow-hidden">
                  <div className="relative w-full h-full p-4">
                    <Image 
                      src={item.logoImage} 
                      alt={`${item.title} logo`}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}