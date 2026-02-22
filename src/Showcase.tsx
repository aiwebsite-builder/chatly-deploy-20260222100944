import React from 'react';
import { motion } from 'framer-motion';

export default function Showcase() {
  return (
    <section className="bg-sky-50 py-20 md:py-28 border-t border-b border-sky-100">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center md:text-left"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Designed for collaboration, built for results.
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Experience a seamless environment where every team member can contribute effectively.
            Our intuitive interface and powerful tools foster creativity and productivity.
          </p>
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: "0 8px 20px rgba(14, 165, 233, 0.3)" }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-sky-600 text-white font-semibold text-lg rounded-xl shadow-lg hover:bg-sky-700 transition-all duration-300"
          >
            See Live Demo
          </motion.button>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 3 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative flex justify-center md:justify-start"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl card-shadow glow-effect transform -rotate-3 hover:rotate-0 transition-transform duration-500 ease-out">
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
              alt="Team collaboration dashboard"
              className="object-cover w-full h-auto max-h-[500px]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
