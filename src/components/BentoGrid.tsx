"use client";

import { motion } from "framer-motion";
import { BookOpen, Trophy, Microscope, Palette, Music, Cpu } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const facilities = [
  {
    title: "The Grand Library",
    description: "A sanctuary of knowledge with over 500,000 volumes and digital archives.",
    icon: <BookOpen className="text-brand-gold" size={28} />,
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1000&auto=format&fit=crop",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Quantum Physics Lab",
    description: "Cutting-edge research facilities for the scientists of tomorrow.",
    icon: <Microscope className="text-brand-gold" size={28} />,
    image: "https://images.unsplash.com/photo-1582719501235-ef530a733f1b?q=80&w=1000&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Olympic Sports Complex",
    description: "Training grounds for elite athletes and champions.",
    icon: <Trophy className="text-brand-gold" size={28} />,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    title: "Robotics Hub",
    description: "Where engineering meets artificial intelligence.",
    icon: <Cpu className="text-brand-gold" size={28} />,
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Arts & Conservatory",
    description: "Refining creative expression through music, drama, and fine arts.",
    icon: <Palette className="text-brand-gold" size={28} />,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1000&auto=format&fit=crop",
    className: "md:col-span-2 md:row-span-1",
  },
];

export default function BentoGrid() {
  return (
    <section id="facilities" className="py-24 px-6 bg-brand-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-gold uppercase tracking-[0.4em] text-xs mb-4"
          >
            Our Facilities
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-brand-pearl"
          >
            Excellence by Design
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-6 auto-rows-[300px]">
          {facilities.map((f, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={cn(
                "group relative overflow-hidden glass border border-brand-gold/10 hover:border-brand-gold/40 transition-all duration-700",
                f.className
              )}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 z-0 bg-cover bg-center grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 opacity-30 group-hover:opacity-50"
                style={{ backgroundImage: `url(${f.image})` }}
              />
              
              {/* Content Overlay */}
              <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end bg-gradient-to-t from-brand-charcoal via-transparent to-transparent">
                <div className="mb-4 transform group-hover:-translate-y-2 transition-transform duration-500">
                  {f.icon}
                </div>
                <h4 className="text-xl font-serif text-brand-gold mb-2 group-hover:text-brand-pearl transition-colors">
                  {f.title}
                </h4>
                <p className="text-brand-pearl/50 text-sm leading-relaxed max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {f.description}
                </p>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none overflow-hidden">
                <div className="absolute top-[-32px] right-[-32px] w-16 h-16 bg-brand-gold/20 rotate-45 transform translate-x-12 -translate-y-12 group-hover:translate-x-10 group-hover:-translate-y-10 transition-transform duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
