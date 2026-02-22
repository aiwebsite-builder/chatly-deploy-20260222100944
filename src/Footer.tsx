import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">Ascend</h3>
          <p className="text-sm leading-relaxed">
            Elevating your team's potential through innovative solutions.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><button className="hover:text-sky-400 transition-colors duration-200">Features</button></li>
            <li><button className="hover:text-sky-400 transition-colors duration-200">Pricing</button></li>
            <li><button className="hover:text-sky-400 transition-colors duration-200">About Us</button></li>
            <li><button className="hover:text-sky-400 transition-colors duration-200">Contact</button></li>
          </ul>
        </div>

        {/* Newsletter / Contact */}
        <div>
          <h4 className="font-semibold text-white mb-4">Stay Connected</h4>
          <p className="text-sm mb-4">Subscribe to our newsletter for updates.</p>
          <div className="flex justify-center md:justify-start">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-2 rounded-l-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-600 text-white placeholder-gray-400"
            />
            <button className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-r-lg transition-colors duration-200 flex items-center">
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-700 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Ascend. All rights reserved.
      </div>
    </footer>
  );
}
