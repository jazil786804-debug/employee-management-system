import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">
          Dev<span className="text-gray-900">Hub</span>
        </h1>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li className="hover:text-blue-600 cursor-pointer duration-300">
            Home
          </li>
          <li className="hover:text-blue-600 cursor-pointer duration-300">
            About
          </li>
          <li className="hover:text-blue-600 cursor-pointer duration-300">
            Services
          </li>
          <li className="hover:text-blue-600 cursor-pointer duration-300">
            Contact
          </li>
        </ul>

        {/* Button */}
        <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 duration-300">
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default Navbar;