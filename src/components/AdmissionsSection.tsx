"use client";

import { motion } from "framer-motion";
import { admissionNotices } from "@/lib/cms";
import { ArrowRight, FileText, CheckCircle } from "lucide-react";

export default function AdmissionsSection() {
  return (
    <section id="admissions" className="py-32 px-6 bg-brand-pearl text-brand-charcoal overflow-hidden border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-brand-gold uppercase tracking-[0.4em] text-xs mb-6 font-bold">Enrollment</h2>
            <h3 className="text-4xl md:text-6xl font-serif leading-tight mb-8">
              Join the Next Generation of <span className="italic text-brand-gold">Global Leaders.</span>
            </h3>
            <p className="text-brand-charcoal/60 text-lg font-light leading-relaxed mb-12">
              The admissions process at Apex Global School is designed to identify students with the curiosity, character, and potential to thrive in our rigorous academic environment.
            </p>
            
            <div className="flex flex-col gap-6 mb-12">
              <div className="flex gap-4 p-6 glass-light border border-brand-gold/10 hover:border-brand-gold/30 transition-all">
                <CheckCircle className="text-brand-gold shrink-0" size={24} />
                <div>
                  <h4 className="font-serif text-lg mb-1">Holistic Review</h4>
                  <p className="text-brand-charcoal/50 text-sm">We look beyond grades to understand the whole person.</p>
                </div>
              </div>
              <div className="flex gap-4 p-6 glass-light border border-brand-gold/10 hover:border-brand-gold/30 transition-all">
                <FileText className="text-brand-gold shrink-0" size={24} />
                <div>
                  <h4 className="font-serif text-lg mb-1">Documented Excellence</h4>
                  <p className="text-brand-charcoal/50 text-sm">Standardized testing and portfolio submissions.</p>
                </div>
              </div>
            </div>

            <button className="bg-brand-charcoal text-brand-pearl px-10 py-5 uppercase tracking-widest text-xs font-bold hover:bg-brand-gold hover:text-brand-charcoal transition-all">
              Apply for Fall 2024
            </button>
          </motion.div>

          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h4 className="text-brand-gold uppercase tracking-[0.2em] text-[10px] font-bold mb-6">Active Notices</h4>
              <div className="flex flex-col gap-4">
                {admissionNotices.map((notice, idx) => (
                  <motion.div
                    key={notice.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-8 glass-light border-l-4 border-l-brand-gold shadow-sm group hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] bg-brand-gold/10 text-brand-gold px-3 py-1 uppercase tracking-widest font-bold">
                        {notice.category}
                      </span>
                      <span className="text-[10px] text-brand-charcoal/30 uppercase tracking-widest">
                        Deadline: {notice.deadline}
                      </span>
                    </div>
                    <h5 className="text-xl font-serif mb-4 group-hover:text-brand-gold transition-colors">{notice.title}</h5>
                    <p className="text-brand-charcoal/50 text-sm leading-relaxed mb-6">{notice.content}</p>
                    <a href={notice.link} className="flex items-center gap-2 text-[10px] text-brand-gold font-bold uppercase tracking-[0.2em] hover:gap-4 transition-all">
                      Review Requirements <ArrowRight size={14} />
                    </a>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Decorative Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-gold/5 rounded-full blur-3xl -z-0" />
          </div>

        </div>
      </div>
    </section>
  );
}
