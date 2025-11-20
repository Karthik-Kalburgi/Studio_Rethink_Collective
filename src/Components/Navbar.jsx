// src/components/Navbar.jsx

import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { MenuOutlined, CloseOutlined } from "@ant-design/icons";
import { FiHome, FiInfo, FiLayers, FiImage, FiPhone } from "react-icons/fi";

// Enhanced SVG Logo on the Right
const SustainabilityLogoRight = () => (
  <svg viewBox="0 0 60 60" width={50} height={50} fill="none">
    <defs>
      <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: "#386641", stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: "#6A994E", stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    
    {/* Outer circle */}
    <circle cx="30" cy="30" r="28" fill="url(#greenGradient)" opacity="0.1" stroke="#386641" strokeWidth="2" />
    
    {/* Main leaf shape */}
    <path
      d="M30,10 Q45,20 45,35 Q45,50 30,50 Q15,50 15,35 Q15,20 30,10Z"
      fill="#6A994E"
      stroke="#386641"
      strokeWidth="2"
    />
    
    {/* Leaf vein */}
    <path
      d="M30,10 Q30,30 30,50"
      stroke="#386641"
      strokeWidth="2"
      fill="none"
    />
    
    {/* Decorative circle center */}
    <circle cx="30" cy="30" r="6" fill="#E63946" />
  </svg>
);

const navLinks = [
  { label: "Home", path: "/", icon: <FiHome className="text-lg" /> },
  { label: "About", path: "/about", icon: <FiInfo className="text-lg" /> },
  { label: "Services", path: "/services", icon: <FiLayers className="text-lg" /> },
  { label: "Projects", path: "/projects", icon: <FiImage className="text-lg" /> },
  { label: "Get In Touch", path: "/getintouch", icon: <FiPhone className="text-lg" /> }
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b-4 border-deepGreen shadow-lg fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left Side - Brand Name */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="hidden sm:block">
              <h1 className="text-base md:text-lg lg:text-2xl font-bold">
                <span className="text-gray-800">Studio</span>{" "}
                <span className="text-accentRed font-extrabold inline-block transition-transform duration-300 hover:scale-125">
                  Rethink
                </span>{" "}
                <span className="text-gray-800">Collective</span>
              </h1>
            </div>
            <div className="sm:hidden text-xl font-bold">
            <span className="text-black">Studio</span>
              <span className="text-accentRed"> Rethink </span>
              <span className="text-black">Collective</span>
            </div>
          </Link>

          {/* Center/Right Side - Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-3 flex-1 justify-center ml-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => {
                  if (isActive) {
                    return "px-3 lg:px-4 py-2 rounded-lg font-semibold text-xs md:text-sm lg:text-base flex items-center gap-2 bg-deepGreen text-white transition-all duration-300";
                  }
                  return "px-3 lg:px-4 py-2 rounded-lg font-semibold text-xs md:text-sm lg:text-base flex items-center gap-2 text-gray-800 bg-white transition-all duration-300 hover:bg-lightGreyish hover:text-deepGreen";
                }}
              >
                <span className="flex items-center gap-1">
                  <span>{link.icon}</span>
                  <span>{link.label}</span>
                </span>
              </NavLink>
            ))}
          </div>

          {/* Right Side - SVG Logo */}
          <div className="hidden lg:flex items-center ml-4">
            <SustainabilityLogoRight />
          </div>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-800 text-2xl p-2 z-40 transition-all duration-300 hover:bg-lightGreyish rounded-lg"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <CloseOutlined /> : <MenuOutlined />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={menuOpen ? "md:hidden bg-white shadow-xl border-t-4 border-deepGreen" : "hidden"}>
        {/* Mobile Brand Display */}
        <div className="px-4 py-4 border-b-2 border-lightGreyish flex items-center gap-3">
          <SustainabilityLogoRight />
          <div>
            <h2 className="text-sm md:text-lg font-bold">
              <span className="text-gray-800">Studio </span>
              <span className="text-accentRed transition-transform duration-300 inline-block hover:scale-125">Rethink</span>
              <span className="text-gray-800"> Collective</span>
            </h2>
          </div>
        </div>

        {/* Mobile Navigation Links */}
        <ul className="flex flex-col items-stretch py-4 px-3">
          {navLinks.map((link) => (
            <li key={link.path} className="w-full">
              <NavLink
                to={link.path}
                className={({ isActive }) => {
                  if (isActive) {
                    return "block w-full px-4 py-4 mb-2 font-semibold text-sm rounded-lg flex items-center gap-3 bg-deepGreen text-white transition-all duration-300";
                  }
                  return "block w-full px-4 py-4 mb-2 font-semibold text-sm rounded-lg flex items-center gap-3 bg-white text-gray-800 transition-all duration-300 hover:bg-lightGreyish";
                }}
                onClick={() => setMenuOpen(false)}
              >
                <span>{link.icon}</span>
                <span>{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        @keyframes none {
          from { opacity: 1; }
          to { opacity: 1; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
