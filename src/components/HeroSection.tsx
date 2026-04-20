"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden bg-brand-charcoal">
      {/* Video Placeholder Overlay */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-charcoal/40 via-transparent to-brand-charcoal z-10" />
        {/* Placeholder for 4K Drone Video */}
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-60 flex items-center justify-center">
            <span className="text-brand-gold/20 text-9xl font-serif">4K DRONE FOOTAGE</span>
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-brand-gold uppercase tracking-[0.5em] text-sm mb-6"
          >
            Est. 1954 • Pursuing Excellence
          </motion.p>
          <h1 className="text-5xl md:text-8xl font-serif text-brand-pearl mb-8 leading-tight">
            Nurturing Visionaries, <br /> 
            <span className="italic text-brand-gold">Crafting Legacies.</span>
          </h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="h-[1px] w-40 bg-brand-gold mx-auto mb-8 origin-center"
          />
          <p className="text-brand-pearl/60 max-w-2xl mx-auto text-lg leading-relaxed font-sans font-light">
            An elite boarding experience where tradition meets innovation. 
            Welcome to the new era of academic luxury at Apex Global School.
          </p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-12 flex flex-col sm:flex-row gap-6 justify-center"
          >
            <button className="bg-brand-gold text-brand-charcoal px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-brand-pearl transition-all">
              Discover Campus
            </button>
            <button className="border border-brand-pearl/30 text-brand-pearl px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-brand-pearl/10 transition-all">
              Request Prospectus
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-brand-gold">Scroll to Explore</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-brand-gold to-transparent" />
      </motion.div>
    </section>
  );
}
