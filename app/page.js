'use client';
import React from 'react';
import { motion } from 'framer-motion';

/** 
 * MINIMALIST UI COMPONENTS 
 */

const Navbar = () => (
  <nav className="fixed top-0 w-full z-[100] flex justify-between items-center px-12 py-8 mix-blend-difference text-white">
    <div className="font-black tracking-tighter text-3xl uppercase">MOA</div>

    <div className="hidden md:flex space-x-12 text-[10px] uppercase tracking-[0.4em] opacity-80">
      <a href="#hero" className="hover:opacity-100 transition-opacity uppercase">Vision</a>
      <a href="#why" className="hover:opacity-100 transition-opacity uppercase">Market</a>
      <a href="#retail" className="hover:opacity-100 transition-opacity uppercase">Leasing</a>
      <a href="#infra" className="hover:opacity-100 transition-opacity uppercase">Infrastructure</a>
    </div>

    <button className="border border-white/20 px-8 py-3 text-[9px] uppercase tracking-[0.2em] backdrop-blur-md hover:bg-white hover:text-black transition-all font-bold">
      Enquire Now
    </button>
  </nav>
);

const Hero = () => (
  <section id="hero" className="relative h-screen flex items-center justify-center bg-black overflow-hidden">
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 0.6 }} 
      transition={{ duration: 2 }}
      className="absolute inset-0"
    >
      <video autoPlay muted loop playsInline className="w-full h-full object-cover">
        <source src="/assets/intro-cinematic.mp4" type="video/mp4" />
      </video>
    </motion.div>
    
    <div className="relative z-10 text-center space-y-8">
      <motion.h1 
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-7xl md:text-[10rem] font-light tracking-tighter text-white font-serif italic leading-none"
      >
        The Epicenter
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="text-white/40 tracking-[0.8em] uppercase text-[11px] font-medium"
      >
        A Global Destination Story
      </motion.p>
    </div>
  </section>
);

const MarketInsight = () => (
  <section id="why" className="bg-[#050505] text-white py-40 px-12 border-t border-white/5">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <img src="/assets/why.jpg" className="w-full h-[600px] object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-1000" />
      </motion.div>
      <div className="space-y-10">
        <h2 className="text-[10px] uppercase tracking-[0.5em] text-white/30">Market Presence</h2>
        <h3 className="text-5xl md:text-7xl font-serif italic leading-tight">Driven by Scale.</h3>
        <p className="text-white/50 font-light text-xl leading-relaxed">
          With over 40 million annual visitors, Mall of America acts as a cultural and commercial magnet, outperforming traditional retail centers globally.
        </p>
        <div className="grid grid-cols-2 gap-12 pt-10 border-t border-white/10">
          <div><p className="text-4xl font-bold tracking-tighter">40M+</p><p className="text-[9px] text-white/30 uppercase tracking-[0.3em] mt-2">Annual Traffic</p></div>
          <div><p className="text-4xl font-bold tracking-tighter">5.6M</p><p className="text-[9px] text-white/30 uppercase tracking-[0.3em] mt-2">Square Feet</p></div>
        </div>
      </div>
    </div>
  </section>
);

const Experience = () => (
  <section id="retail" className="bg-white text-black py-40 px-12">
    <div className="max-w-7xl mx-auto space-y-48">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="order-2 md:order-1 space-y-8">
          <h3 className="text-5xl font-serif italic tracking-tight">Curated Luxury.</h3>
          <p className="text-gray-500 font-light text-lg leading-relaxed">
            Our luxury wing provides a high-end canvas for the world’s most iconic brands to establish their flagship presence.
          </p>
        </div>
        <motion.img 
          whileInView={{ scale: [1.1, 1], opacity: [0, 1] }}
          src="/assets/retail.jpg" 
          className="order-1 md:order-2 w-full h-[500px] object-cover shadow-2xl" 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <motion.img 
          whileInView={{ scale: [1.1, 1], opacity: [0, 1] }}
          src="/assets/rides.jpg" 
          className="w-full h-[500px] object-cover shadow-2xl" 
        />
        <div className="space-y-8">
          <h3 className="text-5xl font-serif italic tracking-tight">Limitless Energy.</h3>
          <p className="text-gray-500 font-light text-lg leading-relaxed">
            Integrated attractions ensure a multi-generational reach that keeps foot traffic consistent year-round.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Infrastructure = () => (
  <section id="infra" className="relative h-screen flex items-center justify-center bg-black overflow-hidden px-10">
    <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale">
      <source src="/assets/mall-footfall-crowd.mp4" type="video/mp4" />
    </video>
    <motion.div 
      whileInView={{ y: [50, 0], opacity: [0, 1] }}
      className="relative z-10 text-center max-w-4xl"
    >
      <h2 className="text-white text-6xl md:text-8xl font-serif italic mb-8">Architectural Legacy.</h2>
      <p className="text-white/50 text-xl font-light italic mb-12">
        A masterpiece of engineering designed to host the future of global commerce.
      </p>
      <button className="bg-white text-black px-14 py-5 text-[10px] uppercase tracking-[0.4em] font-black hover:bg-gray-200 transition-colors">
        Technical Portfolio
      </button>
    </motion.div>
  </section>
);

export default function Home() {
  return (
    <main className="bg-black selection:bg-white selection:text-black scroll-smooth antialiased">
      <Navbar />
      <Hero />
      <MarketInsight />
      <Experience />
      <Infrastructure />
      <footer className="py-24 text-center border-t border-white/5 bg-black space-y-4">
        <p className="text-white/20 text-[9px] uppercase tracking-[0.6em]">Mall of America &copy; 2026 | Commercial Pitch Deck</p>
      </footer>
    </main>
  );
}