"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Info, Maximize, MapPin, Compass } from "lucide-react";

const hotspots = [
  {
    id: 1,
    x: "30%",
    y: "40%",
    title: "The Quadrangle",
    info: "The heart of Apex Global, host to legendary alumni gatherings and outdoor lectures.",
  },
  {
    id: 2,
    x: "65%",
    y: "25%",
    title: "Heritage Hall",
    info: "Our historic main building dating back to 1954, now featuring state-of-the-art smart classrooms.",
  },
  {
    id: 3,
    x: "80%",
    y: "60%",
    title: "The Observatory",
    info: "Equipped with a research-grade telescope for our astrophysics program.",
  },
];

export default function VirtualTour() {
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  return (
    <section id="tour" className="py-24 px-6 bg-brand-pearl text-brand-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-brand-gold uppercase tracking-[0.4em] text-xs mb-4"
            >
              Interactive Experience
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif leading-tight"
            >
              Step Into the World <br /> of <span className="italic">Apex Luxury.</span>
            </motion.h3>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-charcoal/60 max-w-sm text-sm"
          >
            Explore our campus in immersive 360°. Hover over the interactive hotspots to learn more about our world-class facilities.
          </motion.p>
        </div>

        <div className="relative aspect-video w-full glass-light border border-brand-gold/20 overflow-hidden shadow-2xl">
          {/* Simulated 360 Panorama Placeholder */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2086&auto=format&fit=crop')] bg-cover bg-center">
            <div className="absolute inset-0 bg-brand-charcoal/10 backdrop-contrast-125" />
          </div>

          {/* Hotspots */}
          {hotspots.map((spot) => (
            <div
              key={spot.id}
              className="absolute z-20"
              style={{ left: spot.x, top: spot.y }}
            >
              <motion.button
                onMouseEnter={() => setActiveHotspot(spot.id)}
                onMouseLeave={() => setActiveHotspot(null)}
                whileHover={{ scale: 1.2 }}
                className="relative group"
              >
                <div className="w-8 h-8 rounded-full border-2 border-brand-gold bg-brand-gold/20 backdrop-blur-md flex items-center justify-center animate-pulse">
                  <Info size={16} className="text-brand-gold" />
                </div>
                
                {/* Ping Animation */}
                <div className="absolute inset-0 rounded-full bg-brand-gold opacity-20 animate-ping" />

                <AnimatePresence>
                  {activeHotspot === spot.id && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: 10 }}
                      className="absolute bottom-12 left-1/2 -translate-x-1/2 w-64 p-6 glass border border-brand-gold/30 text-brand-pearl z-30"
                    >
                      <h5 className="font-serif text-brand-gold text-lg mb-2">{spot.title}</h5>
                      <p className="text-xs text-brand-pearl/70 leading-relaxed font-sans">{spot.info}</p>
                      <div className="mt-4 flex items-center gap-2 text-[10px] text-brand-gold font-bold tracking-widest uppercase">
                        <MapPin size={12} /> View Gallery
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          ))}

          {/* Controls UI Overlay */}
          <div className="absolute bottom-10 right-10 flex gap-4 z-20">
            <button className="w-12 h-12 glass border border-brand-gold/20 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-charcoal transition-all">
              <Compass size={20} />
            </button>
            <button className="w-12 h-12 glass border border-brand-gold/20 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-charcoal transition-all">
              <Maximize size={20} />
            </button>
          </div>
          
          <div className="absolute top-10 left-10 glass border border-brand-gold/20 px-4 py-2 text-[10px] text-brand-gold tracking-[0.2em] font-bold uppercase z-20">
            Current View: Main Courtyard
          </div>
        </div>
      </div>
    </section>
  );
}
