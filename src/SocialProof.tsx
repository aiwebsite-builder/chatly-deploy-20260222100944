import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Feather, Shield, Cloud, Coffee, Award } from 'lucide-react';

const icons = [
  { icon: Zap, name: "Zapflow" },
  { icon: Feather, name: "Feather" },
  { icon: Shield, name: "ShieldPro" },
  { icon: Cloud, name: "CloudSync" },
  { icon: Coffee, name: "CoffeeCo" },
  { icon: Award, name: "AwardWin" },
];

export default function SocialProof() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="bg-sky-50 py-16 md:py-20 border-t border-b border-sky-100">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-lg font-semibold text-gray-500 mb-10">Trusted by innovative teams worldwide</h2>
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {icons.map((item, index) => (
            <motion.div key={index} variants={itemVariants} className="flex items-center justify-center">
              <item.icon className="h-10 w-10 text-gray-400 hover:text-sky-600 transition-colors duration-300" />
              <span className="sr-only">{item.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
