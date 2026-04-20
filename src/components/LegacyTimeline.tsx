"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const milestones = [
  {
    year: "1954",
    title: "The Foundation",
    description: "Apex Global School was founded by visionary educators with a mission to redefine academic excellence.",
    image: "https://images.unsplash.com/photo-1525921429624-479b6a29d81d?q=80&w=1000&auto=format&fit=crop",
  },
  {
    year: "1972",
    title: "Global Expansion",
    description: "Opening of the Heritage Hall and introduction of international exchange programs.",
    image: "https://images.unsplash.com/photo-1511225594198-b025580fed97?q=80&w=1000&auto=format&fit=crop",
  },
  {
    year: "1995",
    title: "Digital Pioneering",
    description: "Among the first global schools to integrate computer science into the core curriculum.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop",
  },
  {
    year: "2010",
    title: "Sustainability Initiative",
    description: "Our campus achieved net-zero carbon status, setting a benchmark for eco-luxury campuses.",
    image: "https://images.unsplash.com/photo-1510074377623-8cf13fb86c08?q=80&w=1000&auto=format&fit=crop",
  },
  {
    year: "2024",
    title: "The Quantum Era",
    description: "Launch of the Quantum Physics Lab and AI-integrated learning paths for all visionaries.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1000&auto=format&fit=crop",
  },
];

export default function LegacyTimeline() {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-brand-charcoal overflow-visible">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-12 px-24">
          <div className="flex flex-col justify-center min-w-[400px]">
            <h2 className="text-brand-gold uppercase tracking-[0.4em] text-xs mb-4">Our Heritage</h2>
            <h3 className="text-6xl font-serif text-brand-pearl leading-tight">
              A Legacy <br /> 
              <span className="italic text-brand-gold">In Motion.</span>
            </h3>
            <p className="text-brand-pearl/40 mt-8 max-w-sm">
              Explore seven decades of innovation, tradition, and global leadership. Scroll to travel through time.
            </p>
          </div>

          {milestones.map((item, idx) => (
            <div key={idx} className="relative group shrink-0 w-[500px]">
              <div className="aspect-[4/5] overflow-hidden glass border border-brand-gold/10 mb-8 relative">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-40 group-hover:opacity-70"
                />
                <div className="absolute top-8 left-8 text-6xl font-serif text-brand-gold opacity-50 group-hover:opacity-100 transition-opacity">
                  {item.year}
                </div>
              </div>
              <h4 className="text-2xl font-serif text-brand-pearl mb-4 group-hover:text-brand-gold transition-colors">
                {item.title}
              </h4>
              <p className="text-brand-pearl/50 text-sm leading-relaxed max-w-sm">
                {item.description}
              </p>
              
              {/* Connecting Line */}
              <div className="absolute left-[-24px] top-1/2 w-12 h-[1px] bg-brand-gold/20" />
            </div>
          ))}
          
          <div className="min-w-[400px] flex items-center justify-center">
            <div className="text-center">
              <h4 className="text-brand-gold font-serif text-4xl italic mb-4">And growing...</h4>
              <p className="text-brand-pearl/40 text-sm uppercase tracking-widest">The future is being written today.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
