import React from 'react';
import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="w-full bg-[#fdfdfd] py-12 px-6 font-serif text-gray-800 border-t border-gray-100">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Logo and Tagline */}
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-16 h-16 border-2 border-[#b89b5e] rounded-full flex items-center justify-center mb-4">
             {/* Replace with your actual SVG or Image component */}
            <span className="text-[#b89b5e] text-2xl font-bold italic">G</span>
          </div>
          <h2 className="text-[#b89b5e] tracking-[0.2em] text-sm font-semibold uppercase">
            Hotel Ganga Regency
          </h2>
          <p className="mt-4 text-xl md:text-2xl text-gray-700 italic">
            Elevating Luxury | Redefining Hospitality
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-5xl mb-12">
          
          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start space-y-3">
            <h3 className="font-bold mb-2">Quick Links</h3>
            <Link href="/rooms" className="hover:text-[#b89b5e] transition">Rooms</Link>
            <Link href="/dine" className="hover:text-[#b89b5e] transition">Dine</Link>
            <Link href="/banquet" className="hover:text-[#b89b5e] transition">Banquet</Link>
            <Link href="/relax" className="hover:text-[#b89b5e] transition">Relax</Link>
          </div>

          {/* Center Buttons */}
          <div className="flex flex-col items-center justify-center space-y-4">
            {['Rooms', 'Banquet', 'Dine'].map((item) => (
              <button 
                key={item}
                className="w-48 py-3 border border-gray-200 rounded-md bg-white shadow-sm hover:shadow-md hover:border-[#b89b5e] transition-all duration-300 text-gray-600"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Legal Links */}
          <div className="flex flex-col items-center md:items-end space-y-3">
            <h3 className="font-bold mb-2">Legal</h3>
            <Link href="/contact" className="hover:text-[#b89b5e] transition">Contact</Link>
            <Link href="/terms" className="hover:text-[#b89b5e] transition">Terms & Conditions</Link>
            <Link href="/cookies" className="hover:text-[#b89b5e] transition">Cookies</Link>
            <Link href="/privacy" className="hover:text-[#b89b5e] transition">Privacy Policy</Link>
            <Link href="/sitemap" className="hover:text-[#b89b5e] transition">Sitemap</Link>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="w-full border-t border-gray-300 pt-8 mt-4">
          <p className="text-center text-xs tracking-widest font-semibold mb-8 uppercase">
            Follow us on social media
          </p>
          <div className="flex justify-center items-center space-x-8 md:space-x-20">
            <Link href="#" className="p-3 bg-black text-white rounded-full hover:scale-110 transition-transform"><FaFacebookF size={20} /></Link>
            <Link href="#" className="p-3 bg-black text-white rounded-full hover:scale-110 transition-transform"><FaInstagram size={20} /></Link>
            <Link href="#" className="p-3 bg-black text-white rounded-full hover:scale-110 transition-transform"><FaXTwitter size={20} /></Link>
            <Link href="#" className="p-3 bg-black text-white rounded-full hover:scale-110 transition-transform"><FaYoutube size={20} /></Link>
            <Link href="#" className="p-3 bg-black text-white rounded-full hover:scale-110 transition-transform"><FaLinkedinIn size={20} /></Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 text-sm text-gray-600">
          ©2026 Ganga Regency. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;