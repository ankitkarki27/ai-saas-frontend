import React, {useState} from 'react'
import { NavLink, Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import x from '../assets/x.svg';
import reddit from '../assets/reddit.svg';
import discord from '../assets/discord.svg';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
   <nav className="fixed top-0 left-0 right-0 bg-white  z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Logo"
              className="h-8 w-auto object-contain"
            />
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center space-x-4">
            <NavLink to="/" className={({ isActive }) => `text-black text-base hover:underline ${isActive ? 'underline' : ''}`}>
              Overview
            </NavLink>
            <NavLink to="/plans" className={({ isActive }) => `text-black text-base hover:underline ${isActive ? 'underline' : ''}`}>
              Plans
            </NavLink>


            <div className="flex items-center space-x-4">
              {/* Icons placeholder */}
              <img src={x} alt="icon" className="h-4 w-4 cursor-pointer" />
              <img src={reddit} alt="icon" className="h-5 w-5 cursor-pointer" />
              <img src={discord} alt="icon" className="h-5 w-5 cursor-pointer" />
            </div>

            <Link
              to="/"
              className="px-3 py-2 bg-gray-900 text-white rounded-xl text-sm"
            >
              Get the App
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;