"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BentoGrid from "@/components/BentoGrid";
import VirtualTour from "@/components/VirtualTour";
import AdmissionsSection from "@/components/AdmissionsSection";
import LegacyTimeline from "@/components/LegacyTimeline";
import AccreditationWall from "@/components/AccreditationWall";
import CustomCursor from "@/components/CustomCursor";
import Footer from "@/components/Footer";
import { latestNews, upcomingEvents } from "@/lib/cms";
import { ArrowRight, Calendar, Clock } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-charcoal text-brand-pearl selection:bg-brand-gold selection:text-brand-charcoal cursor-none">
      <CustomCursor />
      <Navbar />
      
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Welcome / Mission */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <div className="w-12 h-[1px] bg-brand-gold mb-8" />
            <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-12">
              Where tradition meets the frontier of <span className="italic text-brand-gold">modern education.</span>
            </h2>
            <p className="text-brand-pearl/60 text-lg font-light leading-relaxed mb-12">
              Since 1954, Apex Global School has been the standard-bearer for academic luxury. 
              We don't just teach curricula; we cultivate the intellectual and social character required to lead in a globalized world.
            </p>
            <button className="flex items-center gap-4 text-brand-gold uppercase tracking-[0.3em] text-xs font-bold hover:gap-6 transition-all group">
              Learn about our legacy 
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2.5 Accreditation Wall */}
      <AccreditationWall />

      {/* 3. Bento Grid - Facilities */}
      <BentoGrid />

      {/* 3.5 Legacy Timeline - Horizontal Scroll */}
      <LegacyTimeline />

      {/* 4. Virtual Tour Experience */}
      <VirtualTour />

      {/* 4.5 Admissions notices */}
      <AdmissionsSection />

      {/* 5. CMS Section: Latest News & Events */}
      <section className="py-24 px-6 bg-brand-charcoal overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-24">
          
          {/* Latest News */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-brand-gold uppercase tracking-[0.4em] text-xs mb-4">The Dispatch</h2>
                <h3 className="text-4xl font-serif">Latest News</h3>
              </div>
              <button className="text-brand-pearl/40 hover:text-brand-gold text-xs uppercase tracking-widest transition-colors">View All Press</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {latestNews.map((news, idx) => (
                <motion.div 
                  key={news.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group"
                >
                  <div className="aspect-[16/10] overflow-hidden mb-6 relative">
                    <img 
                      src={news.mainImage} 
                      alt={news.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                    />
                    <div className="absolute top-4 left-4 glass px-3 py-1 text-[10px] text-brand-gold uppercase tracking-widest">
                      {news.category}
                    </div>
                  </div>
                  <h4 className="text-xl font-serif mb-4 group-hover:text-brand-gold transition-colors">{news.title}</h4>
                  <p className="text-brand-pearl/50 text-sm leading-relaxed mb-6">{news.excerpt}</p>
                  <div className="flex items-center gap-4 text-[10px] text-brand-pearl/30 uppercase tracking-widest font-bold">
                    <Calendar size={12} /> {news.publishedAt}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="lg:col-span-1">
             <div className="mb-12">
                <h2 className="text-brand-gold uppercase tracking-[0.4em] text-xs mb-4">Calendar</h2>
                <h3 className="text-4xl font-serif">Key Dates</h3>
              </div>

              <div className="flex flex-col gap-8">
                {upcomingEvents.map((event, idx) => (
                  <motion.div 
                    key={event.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-6 glass border border-brand-gold/10 hover:border-brand-gold/40 transition-all group"
                  >
                    <div className="flex items-center gap-3 text-brand-gold text-[10px] uppercase tracking-widest font-bold mb-4">
                      <Clock size={12} /> {event.date}
                    </div>
                    <h4 className="text-lg font-serif mb-2 group-hover:text-brand-gold transition-colors">{event.title}</h4>
                    <p className="text-brand-pearl/40 text-xs leading-relaxed mb-4">{event.description}</p>
                    <div className="text-[10px] text-brand-pearl/30 uppercase tracking-wider">
                      Location: {event.location}
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <button className="w-full mt-12 py-5 border border-brand-gold/20 text-brand-gold text-xs uppercase tracking-[0.3em] font-bold hover:bg-brand-gold hover:text-brand-charcoal transition-all">
                Full Academy Calendar
              </button>
          </div>
        </div>
      </section>

      {/* 6. Footer */}
      <Footer />
    </main>
  );
}
