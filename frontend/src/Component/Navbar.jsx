import React, { useState, useEffect } from 'react';
import bell from '../assets/2.webp';
import { FaFacebook, FaTwitter, FaYoutube, FaSearch } from 'react-icons/fa';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed w-full h-10 top-0 z-50 flex justify-between px-4 font-bold transition-colors duration-300 ${
        scrolled ? 'bg-yellow-100 text-black ' : 'bg-black text-white'
      }`}
    >
      <button className="flex items-center gap-2">
        <img src={bell} className="w-8 h-8" alt="bell" />
        <span>Local Bond</span>
      </button>
      <div className="flex gap-4 items-center cursor-pointer ">
        <button>School Location Map</button>
        <button>Contact Us</button>
        <button>Now Hiring</button>
        <button>Language</button>
        <button><FaSearch /></button>
        <button><FaFacebook /></button>
        <button><FaTwitter /></button>
        <button><FaYoutube /></button>

      </div>
    </div>
  );
};

export default Navbar;