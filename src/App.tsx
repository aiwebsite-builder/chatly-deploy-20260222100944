import React from 'react';
import Hero from './Hero';
import SocialProof from './SocialProof';
import Features from './Features';
import Showcase from './Showcase';
import CTA from './CTA';
import Footer from './Footer';
import './styles.css'; // Import the custom styles

export default function App() {
  return (
    <div className="font-sans antialiased text-gray-800">
      <Hero />
      <SocialProof />
      <Features />
      <Showcase />
      <CTA />
      <Footer />
    </div>
  );
}
