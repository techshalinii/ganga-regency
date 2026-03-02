"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya S.",
    rating: 5,
    text: "Wonderful Stay At Ganga Regency. The Rooms Are Spacious, Staff Is Courteous.",
    date: "2 Weeks Ago",
  },
  {
    id: 2,
    name: "Rahul M.",
    rating: 5,
    text: "Excellent Hospitality And Clean Rooms. Perfect Banquet Experience.",
    date: "1 Month Ago",
  },
  {
    id: 3,
    name: "Ankita K.",
    rating: 5,
    text: "Comfortable Rooms, Great Food, And Very Helpful Staff.",
    date: "1 Month Ago",
  },
  {
    id: 4,
    name: "Neha T.",
    rating: 5,
    text: "Very peaceful environment and excellent service.",
    date: "2 Months Ago",
  },
  {
    id: 5,
    name: "Amit R.",
    rating: 5,
    text: "Highly recommended for corporate and family events.",
    date: "3 Months Ago",
  },
];

export default function TestimonialSection() {
  const [index, setIndex] = useState(1);
  const [cardsPerView, setCardsPerView] = useState(1);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const sliderRef = useRef<HTMLDivElement>(null);

  const total = testimonials.length;

  // Responsive cards
  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth >= 1024) setCardsPerView(3);
      else if (window.innerWidth >= 768) setCardsPerView(2);
      else setCardsPerView(1);
    };

    updateView();
    window.addEventListener("resize", updateView);
    return () => window.removeEventListener("resize", updateView);
  }, []);

  // Infinite clone setup
  const slides = [
    ...testimonials.slice(-cardsPerView),
    ...testimonials,
    ...testimonials.slice(0, cardsPerView),
  ];

  const next = () => setIndex((prev) => prev + 1);
  const prev = () => setIndex((prev) => prev - 1);

  const handleTransitionEnd = () => {
    if (index >= total + cardsPerView) {
      setTransitionEnabled(false);
      setIndex(cardsPerView);
    }

    if (index < cardsPerView) {
      setTransitionEnabled(false);
      setIndex(total + cardsPerView - 1);
    }
  };

  useEffect(() => {
    if (!transitionEnabled) {
      const timer = setTimeout(() => {
        setTransitionEnabled(true);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [transitionEnabled]);

  return (
    <section className="bg-background-secondary py-10 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto relative">

        {/* ===== HEADER SECTION ===== */}
        <div className="text-center mb-8">
          <header className="flex flex-col items-center mb-12 text-center">
          <h2 className="text-2xl md:text-3xl font-light  text-black uppercase">
            Testimonials
          </h2>
          
          <div className="flex items-center w-full max-w-[180px] mt-3 ">
            <div className="h-[1px] bg-black flex-grow" />
            <div className="mx-3 rotate-45 w-1.5 h-1.5 bg-black" />
            <div className="h-[1px] bg-black flex-grow" />
          </div>
        </header>


          <p className="text-base md:text-lg text-black">
            Google Reviews
          </p>

          <p className="text-sm text-black mt-2">
            See What Our Guests Say About Their Experience At Ganga Regency.
          </p>
        </div>

        {/* ===== LEFT ARROW ===== */}
        <button
          onClick={prev}
          className="absolute left-0 top-[55%] -translate-y-1/2 z-10 bg-white w-10 h-10 flex items-center justify-center rounded-full shadow-md hover:scale-105 transition"
        >
          <ChevronLeft size={20} />
        </button>

        {/* ===== SLIDER ===== */}
        <div className="overflow-hidden">
          <div
            ref={sliderRef}
            onTransitionEnd={handleTransitionEnd}
            className={`flex ${
              transitionEnabled
                ? "transition-transform duration-500 ease-in-out"
                : ""
            }`}
            style={{
              transform: `translateX(-${
                (index * 100) / cardsPerView
              }%)`,
            }}
          >
            {slides.map((item, i) => (
              <div
                key={`${item.id}-${i}`}
                className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-3"
              >
                <div className="bg-[#f5f5f5] rounded-2xl p-6 shadow-lg h-full flex flex-col justify-between">

                  <div
                    className="bg-[#eeeeee] rounded-xl p-6 mb-4"
                    style={{
                      boxShadow:
                        "inset 0 6px 14px rgba(0,0,0,0.18)",
                    }}
                  >
                    {/* Stars */}
                    <div className="flex justify-center gap-1 mb-4">
                      {[...Array(item.rating)].map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          size={18}
                          className="fill-yellow-500 text-yellow-500"
                        />
                      ))}
                    </div>

                    {/* Text */}
                    <p className="text-gray-700 text-sm italic text-center leading-relaxed">
                      “{item.text}”
                    </p>
                  </div>

                  {/* Name & Date */}
                  <div className="text-right">
                    <h4 className="font-semibold text-sm">
                      - {item.name}
                    </h4>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest">
                      {item.date}
                    </span>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== RIGHT ARROW ===== */}
        <button
          onClick={next}
          className="absolute right-0 top-[55%] -translate-y-1/2 z-10 bg-white w-10 h-10 flex items-center justify-center rounded-full shadow-md hover:scale-105 transition"
        >
          <ChevronRight size={20} />
        </button>

        {/* ===== BUTTON BELOW ===== */}
        <div className="text-center mt-16">
          <a
            href="#"
            target="_blank"
            className="inline-flex items-center gap-2 px-6 py-2 border border-black text-sm uppercase tracking-wider hover:bg-black hover:text-white transition duration-300 rounded-md"
          >
            View More On Google →
          </a>
        </div>

      </div>
    </section>
  );
}