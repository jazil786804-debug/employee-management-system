import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300">

      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

        {/* Logo */}

        <div>
          <h2 className="text-3xl font-bold text-white">
            DevHub
          </h2>

          <p className="mt-4 text-gray-400">
            Building modern web experiences using React and Tailwind CSS.
          </p>
        </div>

        {/* Links */}

        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Services</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Contact */}

        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Contact
          </h3>

          <p>Email : hello@devhub.com</p>
          <p className="mt-2">Phone : +92 300 1234567</p>
          <p className="mt-2">Pakistan</p>
        </div>

      </div>

      <div className="border-t border-gray-700 text-center py-5 text-gray-400">
        © 2026 DevHub. All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;