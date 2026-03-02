import React from 'react';
import { MapPin, Heart, Utensils, Sparkles } from 'lucide-react';

const WhyChooseUs = () => {
  const items = [
    { title: "Prime Location", desc: "In The Heart Of Jamshedpur With Easy Access To Business Hubs, Attractions, And Transport.", icon: <MapPin className="text-yellow-500 w-5 h-5" /> },
    { title: "Warm Hospitality", desc: "Attentive Staff And Personalised Service To Make Every Stay And Event Memorable.", icon: <Heart className="text-red-500 w-5 h-5 fill-current" /> },
    { title: "Dining & Events", desc: "Multiple Dining Options And Versatile Spaces For Weddings, Meetings, And Celebrations.", icon: <Utensils className="text-yellow-500 w-5 h-5" /> },
    { title: "Comfort & Style", desc: "Well-Appointed Rooms And Modern Amenities For Business And Leisure Travellers.", icon: <Sparkles className="text-yellow-500 w-5 h-5" /> },
  ];

  return (
    <section className="bg-transparent py-24 px-6 font-serif text-center">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <div className="flex flex-col items-center">
            <h2 className="text-2xl md:text-3xl tracking-[0.3em] uppercase text-gray-800 font-medium mb-3">Why Choose Us</h2>
            <div className="flex items-center justify-center w-full max-w-md opacity-60">
              <div className="h-[1px] w-28 bg-black rounded-full"></div>
              <div className="mx-3 rotate-45 w-2 h-2 bg-black"></div>
              <div className="h-[1px] w-28 bg-black rounded-full"></div>
            </div>
          </div>
          <h3 className="text-3xl md:text-4xl mt-10 text-gray-900 font-light tracking-wide">From Location To Service And Amenities</h3>
          <p className="mt-4 text-gray-600 text-lg font-light italic">Here's What Makes Ganga Regency The Right Choice For Your Stay And Events.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div key={i} className="bg-white/90 backdrop-blur-sm rounded-[2.5rem] p-10 shadow-[0_10px_40px_rgba(255,255,255,0.2),0_15px_30px_rgba(0,0,0,0.05)] flex flex-col items-center hover:bg-white transition-all duration-300 border border-white/50">
              <div className="w-14 h-14 rounded-full bg-white shadow-inner flex items-center justify-center mb-6 border border-gray-50">{item.icon}</div>
              <h4 className="text-lg font-bold text-gray-800 border-b border-gray-200 pb-2 mb-4 tracking-tight">{item.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;