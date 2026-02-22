import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center md:text-left"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 leading-tight mb-6">
            Unlock Your Team's Full <span className="text-sky-600">Potential</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-lg mx-auto md:mx-0">
            Streamline your workflows, boost productivity, and achieve your goals faster with our intuitive platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 8px 20px rgba(14, 165, 233, 0.3)" }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-sky-600 text-white font-semibold text-lg rounded-xl shadow-lg hover:bg-sky-700 transition-all duration-300"
            >
              Get Started
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, borderColor: "rgba(14, 165, 233, 0.5)" }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-white text-gray-800 font-semibold text-lg rounded-xl border border-gray-300 hover:border-sky-400 transition-all duration-300"
            >
              Learn More
            </motion.button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 40, rotate: -5 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative flex justify-center md:justify-end mt-12 md:mt-0"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl card-shadow glow-effect transform rotate-3 hover:rotate-0 transition-transform duration-500 ease-out">
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80"
              alt="Dashboard interface"
              className="object-cover w-full h-auto max-h-[500px]"
            />
          </div>
        </motion.div>
      </div>
      {/* Subtle background gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-sky-50 to-white opacity-50 z-0"></div>
    </section>
  );
}
