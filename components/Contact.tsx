"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, Phone, Navigation, MessageCircle } from "lucide-react";

const hours = [
  { day: "Montag – Samstag", time: "10:00 – 19:30 Uhr" },
  { day: "Sonntag", time: "Geschlossen" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 md:py-36 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-[#B8924A] text-xs uppercase tracking-[0.35em] font-[family-name:var(--font-inter)] mb-5">
            Wir freuen uns auf Sie
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl text-[#2A2A2A] font-500 leading-tight">
            Besuch uns in{" "}
            <span className="italic text-[#C05D3C]">Heidelberg</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-10"
          >
            {/* Address */}
            <div className="flex gap-4">
              <div className="mt-1 flex-shrink-0">
                <MapPin size={18} className="text-[#B8924A]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-[#2A2A2A]/40 font-[family-name:var(--font-inter)] mb-1">
                  Adresse
                </p>
                <p className="font-[family-name:var(--font-inter)] text-[#2A2A2A] font-400">
                  Plöck 8
                </p>
                <p className="font-[family-name:var(--font-inter)] text-[#2A2A2A] font-400">
                  69117 Heidelberg
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="mt-1 flex-shrink-0">
                <Clock size={18} className="text-[#B8924A]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-[#2A2A2A]/40 font-[family-name:var(--font-inter)] mb-3">
                  Öffnungszeiten
                </p>
                <div className="space-y-2">
                  {hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-8">
                      <span className="font-[family-name:var(--font-inter)] text-[#2A2A2A]/70 text-sm font-300">
                        {h.day}
                      </span>
                      <span
                        className={`font-[family-name:var(--font-inter)] text-sm font-400 ${
                          h.day === "Sonntag"
                            ? "text-[#2A2A2A]/40 italic"
                            : "text-[#2A2A2A]"
                        }`}
                      >
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="mt-1 flex-shrink-0">
                <Phone size={18} className="text-[#B8924A]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-[#2A2A2A]/40 font-[family-name:var(--font-inter)] mb-1">
                  Telefon
                </p>
                <a
                  href="tel:+4915224071850"
                  className="font-[family-name:var(--font-inter)] text-[#2A2A2A] font-400 hover:text-[#C05D3C] transition-colors"
                >
                  01522 4071850
                </a>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="tel:+4915224071850"
                className="flex items-center gap-2 px-5 py-3 bg-[#3A4A3A] text-white text-xs tracking-widest uppercase font-[family-name:var(--font-inter)] hover:bg-[#2A3A2A] transition-colors"
              >
                <Phone size={14} />
                Anrufen
              </a>
              <a
                href="https://maps.google.com/?q=Plöck+8+69117+Heidelberg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 border border-[#3A4A3A] text-[#3A4A3A] text-xs tracking-widest uppercase font-[family-name:var(--font-inter)] hover:bg-[#3A4A3A] hover:text-white transition-all"
              >
                <Navigation size={14} />
                Route
              </a>
              <a
                href="https://wa.me/491522407185"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 bg-[#25D366] text-white text-xs tracking-widest uppercase font-[family-name:var(--font-inter)] hover:bg-[#1DAE55] transition-colors"
              >
                <MessageCircle size={14} />
                WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right: Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="overflow-hidden aspect-[4/3] md:aspect-auto md:h-[440px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2596.3583474986567!2d8.697999576843762!3d49.40962097143316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4797c1219c6d2b43%3A0x7e4ae7e0c7b57f52!2sPlöck%208%2C%2069117%20Heidelberg!5e0!3m2!1sde!2sde!4v1700000000000!5m2!1sde!2sde"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(20%) contrast(105%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Olanda Italy — Plöck 8, Heidelberg"
                className="w-full h-full"
              />
            </div>
            {/* Gold accent */}
            <div className="absolute -bottom-3 -right-3 w-full h-full border border-[#B8924A]/20 -z-10 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
