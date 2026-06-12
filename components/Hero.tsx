"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      {/* PLATZHALTER - durch echtes Olanda-Hintergrundbild ersetzen */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=1920&q=80&auto=format&fit=crop"
          alt="Apulische Feinkost"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/70" />
        {/* Subtle warm tint */}
        <div className="absolute inset-0 bg-[#3A1A0A]/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.3em" }}
          animate={{ opacity: 1, letterSpacing: "0.4em" }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-[#B8924A] text-xs uppercase tracking-[0.4em] font-[family-name:var(--font-inter)] font-400 mb-6"
        >
          Heidelberg · Apulien
        </motion.p>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-[family-name:var(--font-playfair)] text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-500 leading-[1.05] mb-6"
        >
          Olanda{" "}
          <span className="italic text-[#D4A96A]">Italy</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="text-white/80 text-base sm:text-lg md:text-xl font-[family-name:var(--font-inter)] font-300 leading-relaxed max-w-2xl mx-auto mb-12"
        >
          Apulische Tradition seit 1990 — jetzt in Heidelberg
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#specialties"
            className="w-full sm:w-auto px-8 py-4 bg-[#B8924A] text-white text-xs tracking-widest uppercase font-[family-name:var(--font-inter)] hover:bg-[#D4A96A] transition-colors duration-300"
          >
            Sortiment entdecken
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 border border-white text-white text-xs tracking-widest uppercase font-[family-name:var(--font-inter)] hover:bg-white hover:text-[#2A2A2A] transition-all duration-300"
          >
            Besuch uns
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 hover:text-white/90 transition-colors"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  );
}
