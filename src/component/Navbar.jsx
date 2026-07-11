import React, { useState } from 'react';
import { 
  FaAws, 
  FaHome, 
  FaInfoCircle, 
  FaServicestack, 
  FaEnvelope, 
  FaUserCircle,
  FaTimes,
  FaSearch
} from 'react-icons/fa';
import { SlUserFemale } from "react-icons/sl";
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <>
      {/* Navbar */}
      <nav className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-2xl sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo Section */}
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="bg-white/10 backdrop-blur-sm p-2.5 rounded-xl group-hover:rotate-12 transition-all duration-300 group-hover:bg-white/20">
                <SlUserFemale className="text-3xl text-sky-400 group-hover:text-sky-300 transition-colors" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text text-transparent tracking-wider group-hover:scale-105 transition-transform">
                Nikki Vishwakarma
              </span>
            </div>

            {/* Navigation Links - Center */}
            <div className="hidden md:flex items-center space-x-1">
              {[
                { name: 'Home', path:"/", icon: FaHome },
                { name: 'About Us', path:"/about", icon: FaInfoCircle },
                { name: 'Services', path:"/services", icon: FaServicestack },
                { name: 'Content', path:"/content", icon: FaEnvelope }
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="flex items-center gap-2 px-4 py-2.5 text-gray-300 hover:text-white rounded-xl hover:bg-white/10 transition-all duration-300 text-sm font-medium group"
                >
                  <item.icon className="text-lg text-sky-400 group-hover:text-sky-300 group-hover:scale-110 transition-all" />
                  <span className="group-hover:text-white transition-colors">{item.name}</span>
                </Link>
              ))}
            </div>

            {/* Right Side - Phone Number */}
            <div className="flex items-center gap-2">
              <a
                href="tel:8400654671"
                className="relative group flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-xl transition-all duration-300 text-gray-300 hover:text-white font-medium border border-white/10 hover:border-white/20"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-sky-400 group-hover:text-sky-300 transition-colors" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span className="hidden sm:inline group-hover:text-white transition-colors">8400654671</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Menu - Optional (shows on small screens) */}
        <div className="md:hidden bg-white/5 backdrop-blur-sm px-4 py-3 flex justify-around border-t border-white/5">
          {[
            { name: 'Home', icon: FaHome },
            { name: 'About', icon: FaInfoCircle },
            { name: 'Services', icon: FaServicestack },
            { name: 'Content', icon: FaEnvelope }
          ].map((item) => (
            <a
              key={item.name}
              href="#"
              className="flex flex-col items-center text-gray-400 hover:text-white text-xs transition-colors group"
            >
              <item.icon className="text-xl text-sky-400 group-hover:text-sky-300 mb-1 transition-colors" />
              <span className="group-hover:text-white transition-colors">{item.name}</span>
            </a>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navbar;