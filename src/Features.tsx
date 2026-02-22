import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, ShieldCheck, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: Rocket,
    title: "Blazing Fast Performance",
    description: "Experience unparalleled speed and responsiveness that keeps your team productive and focused.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Reliable",
    description: "Your data is protected with industry-leading encryption and robust security protocols.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Growth",
    description: "Grow without limits. Our platform scales with your business, from startups to enterprises.",
  },
];

export default function Features() {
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Core Capabilities</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to succeed, designed for modern teams.
          </p>
        </div>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, boxShadow: "0 15px 35px rgba(0,0,0,0.1), 0 5px 15px rgba(0,0,0,0.05)" }}
              transition={{ duration: 0.3 }}
              className="bg-white p-8 rounded-2xl border border-gray-200 card-shadow text-center"
            >
              <feature.icon className="h-12 w-12 text-sky-600 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
