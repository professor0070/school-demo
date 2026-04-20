"use client";

import { motion } from "framer-motion";

const partners = [
  "University of Oxford",
  "IB World School",
  "Cambridge International",
  "Harvard University",
  "Yale University",
  "Eco-Schools Global",
  "Council of International Schools",
];

export default function AccreditationWall() {
  return (
    <section className="py-24 bg-brand-pearl border-t border-brand-gold/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-4"
          >
            Accreditations & Partnerships
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl md:text-3xl font-serif text-brand-charcoal"
          >
            A Network of Global Excellence
          </motion.h3>
        </div>

        <div className="relative flex overflow-hidden">
          {/* Animated scrolling wall */}
          <motion.div 
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              duration: 30,
              ease: "linear",
              repeat: Infinity,
            }}
            className="flex whitespace-nowrap"
          >
            {[...partners, ...partners].map((partner, idx) => (
              <div 
                key={idx} 
                className="px-12 flex flex-col items-center justify-center border-r border-brand-gold/10"
              >
                <div className="text-brand-charcoal/20 group-hover:text-brand-gold transition-colors font-serif text-xl md:text-2xl tracking-widest uppercase">
                  {partner}
                </div>
                <div className="h-[1px] w-12 bg-brand-gold/20 mt-4 group-hover:w-full transition-all" />
              </div>
            ))}
          </motion.div>
          
          {/* Fading Edges */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-brand-pearl to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-brand-pearl to-transparent z-10" />
        </div>
      </div>
    </section>
  );
}
