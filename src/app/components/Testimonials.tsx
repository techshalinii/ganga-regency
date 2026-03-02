import React from 'react';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Testimonials = () => {
  const reviews = [
    { name: "Priya S.", time: "2 Weeks Ago", text: "“Wonderful Stay At Ganga Regency. The Rooms Are Spacious, Staff Is Courteous, And The Location Is Convenient. Will Definitely Come Back.”" },
    { name: "Rahul M.", time: "1 Month Ago", text: "“Excellent Hospitality And Clean Rooms. The Banquet Hall Was Perfect For Our Event. Highly Recommend For Both Stay And Events.”" },
    { name: "Ankita K.", time: "1 Month Ago", text: "“Comfortable Rooms, Great Food At The Restaurant, And Very Helpful Staff. A Great Choice For Business Or Leisure In Jamshedpur.”" }
  ];

  return (
    <section className="bg-transparent py-20 px-4 md:px-8 font-serif text-center relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="flex flex-col items-center">
            <h2 className="text-2xl md:text-3xl tracking-[0.3em] uppercase text-[#1a1a1a] font-medium mb-2">Testimonials</h2>
            <div className="flex items-center justify-center w-full max-w-md">
              <div className="h-[1.5px] w-24 bg-black/60 rounded-full"></div>
              <div className="mx-3 rotate-45 w-2 h-2 bg-black"></div>
              <div className="h-[1.5px] w-24 bg-black/60 rounded-full"></div>
            </div>
          </div>
          <h3 className="text-3xl md:text-4xl mt-8 text-gray-900">Google Reviews</h3>
          <p className="mt-4 text-gray-700 text-lg">See What Our Guests Say About Their Experience At Ganga Regency.</p>
        </div>

        <div className="relative flex items-center px-2 md:px-12">
          <button className="absolute left-0 z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50"><FaChevronLeft className="text-gray-400" /></button>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {reviews.map((r, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] p-8 shadow-[0_15px_45px_rgba(0,0,0,0.1)] flex flex-col justify-between min-h-[320px]">
                <div>
                  <div className="flex justify-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => <FaStar key={i} className="text-[#FFD700]" />)}
                  </div>
                  <p className="text-gray-700 italic text-sm leading-relaxed">{r.text}</p>
                </div>
                <div className="mt-6 border-t border-gray-100 pt-4">
                  <p className="font-bold text-gray-900">- {r.name}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-tighter">{r.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="absolute right-0 z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50"><FaChevronRight className="text-gray-400" /></button>
        </div>
        <button className="mt-12 px-8 py-2 bg-transparent border border-black/40 rounded-xl hover:bg-black/5 transition-all text-sm font-medium">View More On Google →</button>
      </div>
    </section>
  );
};

export default Testimonials;