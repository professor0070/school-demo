"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Globe, X, MessageSquare, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal pt-24 pb-12 px-6 border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-8">
            <span className="text-3xl font-serif font-bold tracking-widest text-brand-gold">
              APEX
            </span>
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-brand-pearl/60 mt-1">
              Global School
            </span>
          </Link>
          <p className="text-brand-pearl/40 text-sm leading-relaxed mb-8">
            Established in 1954, Apex Global School remains committed to the pursuit of academic excellence and the cultivation of visionary leadership.
          </p>
          <div className="flex gap-4">
            {[Globe, X, MessageSquare, Mail].map((Icon, idx) => (
              <a key={idx} href="#" className="w-10 h-10 rounded-full border border-brand-pearl/10 flex items-center justify-center text-brand-pearl/50 hover:border-brand-gold hover:text-brand-gold transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="col-span-1">
          <h5 className="text-brand-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-8">Explore</h5>
          <ul className="flex flex-col gap-4">
            {["Academic Excellence", "Campus Life", "Admissions", "Global Alumni", "Summer Programs"].map((item) => (
              <li key={item}>
                <a href="#" className="text-brand-pearl/60 text-sm hover:text-brand-pearl transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-1">
          <h5 className="text-brand-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-8">Contact</h5>
          <ul className="flex flex-col gap-6">
            <li className="flex gap-4 items-start">
              <MapPin size={18} className="text-brand-gold shrink-0" />
              <span className="text-brand-pearl/60 text-sm">124 Academic Ave, <br /> Oxford, UK OX1 4JD</span>
            </li>
            <li className="flex gap-4 items-center">
              <Phone size={18} className="text-brand-gold shrink-0" />
              <span className="text-brand-pearl/60 text-sm">+44 (0) 1865 243 000</span>
            </li>
            <li className="flex gap-4 items-center">
              <Mail size={18} className="text-brand-gold shrink-0" />
              <span className="text-brand-pearl/60 text-sm">admissions@apexglobal.edu</span>
            </li>
          </ul>
        </div>

        <div className="col-span-1">
          <h5 className="text-brand-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-8">Newsletter</h5>
          <p className="text-brand-pearl/40 text-sm mb-6">Receive curated updates on school events and academic notices.</p>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="w-full bg-brand-pearl/5 border border-brand-pearl/10 px-4 py-4 text-sm text-brand-pearl font-light focus:outline-none focus:border-brand-gold transition-colors"
            />
            <button className="absolute right-2 top-2 bottom-2 bg-brand-gold text-brand-charcoal text-[10px] font-bold uppercase tracking-widest px-4 hover:bg-brand-pearl transition-all">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-12 border-t border-brand-pearl/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-brand-pearl/20 text-[10px] uppercase tracking-widest">
          © 2024 Apex Global School. All rights reserved.
        </p>
        <div className="flex gap-8">
          {["Privacy Policy", "Terms of Service", "Accessibility"].map((item) => (
            <a key={item} href="#" className="text-brand-pearl/20 text-[10px] uppercase tracking-widest hover:text-brand-pearl transition-colors">{item}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
