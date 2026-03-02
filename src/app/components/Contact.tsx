import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="bg-transparent py-20 px-4 md:px-8 font-serif">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex flex-col items-center">
            <h2 className="text-2xl md:text-3xl tracking-[0.3em] uppercase text-[#1a1a1a] font-medium mb-2">Contact Us</h2>
            <div className="flex items-center justify-center w-full max-w-md">
              <div className="h-[1.5px] w-24 bg-black/60 rounded-full"></div>
              <div className="mx-3 rotate-45 w-2 h-2 bg-black"></div>
              <div className="h-[1.5px] w-24 bg-black/60 rounded-full"></div>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl mt-8 text-gray-900">Get In Touch</h1>
          <p className="mt-4 text-gray-700 text-lg">Reach Out For Reservations, Enquiries, Or Event Bookings. We're Here To Help.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-[#F8F5F0] rounded-[3.5rem] p-10 shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
            <h3 className="text-xl font-bold mb-8 text-gray-800">Make an Enquiry</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Name" className="w-full p-4 rounded-xl border-none outline-none shadow-sm" />
                <input type="text" placeholder="Phone" className="w-full p-4 rounded-xl border-none outline-none shadow-sm" />
              </div>
              <input type="email" placeholder="Email Id" className="w-full p-4 rounded-xl border-none outline-none shadow-sm" />
              <input type="text" placeholder="Subject" className="w-full p-4 rounded-xl border-none outline-none shadow-sm" />
              <textarea rows={4} placeholder="Message" className="w-full p-4 rounded-xl border-none outline-none shadow-sm resize-none"></textarea>
              <button className="flex items-center space-x-2 px-8 py-3 bg-[#E8E4DB] border border-gray-300 rounded-xl hover:bg-white transition-all text-sm font-bold">
                <span>Send A Message</span> <FaPaperPlane className="text-xs" />
              </button>
            </form>
          </div>

          <div className="lg:col-span-4 space-y-4 bg-[#F8F5F0] p-6 rounded-[3.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
            {[
              { label: 'Phone', val: '+91 090310 01905', icon: <FaPhoneAlt /> },
              { label: 'Email', val: 'Info@HotelGaregency.Com', icon: <FaEnvelope /> },
              { label: 'Address', val: '71 New Baradwari, Sakchi, Jamshedpur, Jharkhand 831001, India', icon: <FaMapMarkerAlt /> },
              { label: 'Opening Hours', val: 'Check-In: 12:00 PM \n Check-Out: 11:00 AM', icon: <FaClock /> },
            ].map((info, i) => (
              <div key={i} className="bg-white p-5 rounded-[2rem] flex items-center space-x-4 shadow-sm">
                <div className="p-3 border border-gray-100 rounded-full text-lg">{info.icon}</div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">{info.label}</p>
                  <p className="font-bold text-[11px] text-gray-800 whitespace-pre-line">{info.val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;