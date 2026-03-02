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

      <div className="bg-white h-20 md:h-24 flex items-center justify-center">
        <Image
          src="/images/logo.png"
          alt="Hotel Ganga Regency"
          width={400}
          height={400}
          className="h-40 md:h-50 w-auto object-contain"
          priority
        />
      </div>


<nav className="bg-foreground border-y border-foreground/20">
  <div className="max-w-7xl mx-auto px-6">

    <div className="h-20 flex items-center justify-between md:justify-center">

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-10 lg:gap-14 text-base font-medium tracking-wide">
        {navLinks.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              className="transition-colors duration-200 hover:text-background-secondary"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile Toggle */}
      <div className="md:hidden ml-auto">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </div>

    {isOpen && (
      <div className="md:hidden pb-4">
        <ul className="flex flex-col items-center gap-6 text-base font-medium">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="transition-colors duration-200 hover:text-background-secondary"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    )}

  </div>
</nav>
    </header>
  );
}