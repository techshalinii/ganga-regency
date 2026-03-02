"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
  { name: "Rooms", href: "#rooms" },
  { name: "Restaurants", href: "#restaurants" },
  { name: "Banquet Halls", href: "#banquet" },
  { name: "Reservations", href: "#reservations" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full">

      <div className="bg-white h-30 flex items-center justify-center">
        <Image
          src="/images/logo.png"
          alt="Hotel Ganga Regency"
          width={400}
        height={400}
          className="h-50 w-auto object-contain"
          priority
        />
      </div>

      {/* 🔽 Navbar Section */}
      <nav className="bg-foreground border-y border-foreground/20 h-20 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">

          {/* Desktop Menu */}
          <ul className="hidden md:flex justify-center items-center gap-10 lg:gap-14 text-base font-medium tracking-wide">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="transition-colors duration-200 hover:text-foreground"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Toggle */}
          <div className="md:hidden flex justify-end">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ${
              isOpen ? "max-h-96 mt-4" : "max-h-0"
            }`}
          >
            <ul className="flex flex-col items-center gap-6 text-base font-medium pb-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="transition-colors duration-200 hover:text-foreground"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </nav>

    </header>
  );
}