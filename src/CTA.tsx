import React from 'react';
import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section className="bg-gray-900 py-20 md:py-28 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
        >
          Ready to Elevate Your Workflow?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto"
        >
          Join thousands of successful teams who trust us to power their productivity.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(14, 165, 233, 0.4)" }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-5 bg-sky-600 text-white font-bold text-xl rounded-xl shadow-lg hover:bg-sky-700 transition-all duration-300 transform"
        >
          Start Your Free Trial Today
        </motion.button>
      </div>
    </section>
  );
}
