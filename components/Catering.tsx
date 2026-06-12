"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Catering() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="catering" className="relative py-24 md:py-40 overflow-hidden">
      {/* Background image */}
      {/* PLATZHALTER - durch echtes Olanda-Catering/Geschenkbox-Foto ersetzen */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80&auto=format&fit=crop"
          alt="Italienische Geschenkbox"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#2A2A2A]/75" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[#B8924A] text-xs uppercase tracking-[0.35em] font-[family-name:var(--font-inter)] mb-5">
            Events & Geschenke
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl text-white font-500 leading-tight mb-8">
            Für besondere{" "}
            <span className="italic text-[#D4A96A]">Momente</span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg font-[family-name:var(--font-inter)] font-300 leading-relaxed max-w-2xl mx-auto mb-6">
            Sie planen ein Firmenevent, eine Hochzeit oder ein Geburtstagsessen? Wir stellen Ihnen ein individuelles Catering aus apulischen Spezialitäten zusammen.
          </p>
          <p className="text-white/70 text-base sm:text-lg font-[family-name:var(--font-inter)] font-300 leading-relaxed max-w-2xl mx-auto mb-12">
            Oder verschenken Sie Italien: Unsere handbestückten Feinkostboxen mit Burrata, Olivenöl, Taralli und Wein sind das perfekte Geschenk für besondere Anlässe.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/491522407185"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#B8924A] text-white text-xs tracking-widest uppercase font-[family-name:var(--font-inter)] hover:bg-[#D4A96A] transition-colors duration-300"
            >
              Anfragen per WhatsApp
            </a>
            <a
              href="tel:+4915224071850"
              className="px-8 py-4 border border-white text-white text-xs tracking-widest uppercase font-[family-name:var(--font-inter)] hover:bg-white hover:text-[#2A2A2A] transition-all duration-300"
            >
              Anrufen
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
