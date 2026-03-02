import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const restaurantData = [
  {
    tagline: "Multi-Cuisine",
    title: "CAVA",
    description: "Our All-Day Restaurant Where Flavours From Around The World Meet Local Ingredients. From Hearty Breakfasts To Curated Dinners, CAVA Offers A Relaxed Yet Refined Dining Experience With River Views.",
    image: "/cava.jpg", 
    reverse: false,
  },
  {
    tagline: "Bar & Lounge",
    title: "GOSSIP",
    description: "Where The Evening Comes Alive. GOSSIP Is Our Bar And Lounge—Signature Cocktails, Small Plates, And A Vibrant Atmosphere. The Perfect Spot To Unwind After A Day By The River.",
    image: "/gossip.jpg",
    reverse: true,
  }
];

const RestaurantsSection = () => {
  return (
    <section className="bg-[#D4BC7D] py-20 px-4 md:px-10 font-serif">
      {/* Header Section */}
      <div className="text-center mb-20">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-px w-12 bg-black opacity-40"></div>
          <h2 className="text-3xl md:text-4xl font-normal tracking-wide uppercase">Our Restaurants</h2>
          <div className="h-px w-12 bg-black opacity-40"></div>
        </div>
        <div className="max-w-2xl mx-auto space-y-2">
            <p className="text-lg font-medium text-gray-900 leading-tight">
                CAVA, GOSSIP, And GANGA REGENCY Come Together To Offer A Trio Of Exceptional Dining Destinations.
            </p>
            <p className="text-sm text-gray-700 italic">
                From Refined Elegance To Vibrant Social Energy, Every Space Is Crafted To Leave A Lasting Impression.
            </p>
        </div>
      </div>

      {/* Cards Wrapper */}
      <div className="max-w-6xl mx-auto space-y-24">
        {restaurantData.map((res, index) => (
          <div 
            key={index} 
            className={`flex flex-col ${res.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center`}
          >
            {/* Image Section */}
            <div className="w-full md:w-[40%] z-20 -mb-10 md:mb-0 md:-mr-12 md:-ml-0 lg:-mr-20 relative px-4">
               <div className="aspect-square relative rounded-3xl overflow-hidden border-[6px] border-white shadow-2xl">
                  {/* <Image src={res.image} alt={res.title} fill className="object-cover" /> */}
                  <div className="absolute inset-0 bg-neutral-800/20"></div> {/* Overlay */}
                  
                  {/* Carousel Dots */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {[1, 2, 3, 4].map((dot) => (
                      <div key={dot} className={`h-1.5 w-4 rounded-full ${dot === 1 ? 'bg-white' : 'bg-white/40'}`}></div>
                    ))}
                  </div>
               </div>
            </div>

            {/* White Content Card */}
            <div className="w-full md:w-[75%] bg-[#F9F9F7] rounded-[40px] p-10 pt-20 md:p-16 md:pl-28 lg:pl-36 shadow-lg border border-white">
              <div className={`max-w-md ${res.reverse ? 'mr-auto text-left' : 'ml-0 text-left'}`}>
                <div className="w-16 h-px bg-black mb-4"></div>
                <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-1">{res.tagline}</p>
                <h4 className="text-3xl font-bold mb-6 tracking-tight text-gray-900">{res.title}</h4>
                <p className="text-gray-700 leading-relaxed text-base mb-10">
                  {res.description}
                </p>
                <button className="flex items-center gap-3 bg-[#E5E5E5] hover:bg-gray-300 transition-all px-8 py-3 rounded-xl text-sm font-bold border border-gray-300 shadow-sm">
                  Reserve A Table <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RestaurantsSection;