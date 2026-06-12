"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Story() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="story" ref={ref} className="py-24 md:py-36 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[#B8924A] text-xs uppercase tracking-[0.35em] font-[family-name:var(--font-inter)] mb-5">
              Unsere Geschichte
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl text-[#2A2A2A] font-500 leading-tight mb-8">
              Eine Familie.{" "}
              <span className="italic text-[#C05D3C]">Eine Leidenschaft.</span>
            </h2>
            <div className="space-y-5 font-[family-name:var(--font-inter)] text-[#2A2A2A]/70 text-base leading-relaxed font-300">
              <p>
                Seit 1990 stellt unsere Familie in der Provinz Lecce — dem Herzen Apuliens — täglich frische Käsespezialitäten her. Burrata, Mozzarella, Ricotta und Caciocavallo: jedes Produkt nach überlieferten Rezepten, mit Milch von regionalen Betrieben.
              </p>
              <p>
                Domenico und Nunzia brachten diese Tradition nach Heidelberg. Hier ist Olanda Italy mehr als ein Laden — es ist ein Stück Apulien mitten in der Altstadt. Frisch, ehrlich, handgemacht.
              </p>
              <p>
                Was nicht aus der Heimat kommt, entsteht täglich vor Ort: Puccia, Focaccia, Cannoli — gebacken und gefüllt, wie wir es von Nonna gelernt haben.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-[#2A2A2A]/10 pt-10">
              {[
                { value: "1990", label: "Seit" },
                { value: "35+", label: "Jahre Tradition" },
                { value: "Apulien", label: "Ursprung" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl text-[#3A4A3A] font-600">
                    {item.value}
                  </p>
                  <p className="text-xs text-[#2A2A2A]/50 font-[family-name:var(--font-inter)] mt-1 tracking-wide">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* PLATZHALTER - durch echtes Olanda-Familienfoto oder Käserei-Bild ersetzen */}
            <div className="relative overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=80&auto=format&fit=crop"
                alt="Frische apulische Käsespezialitäten"
                className="w-full h-full object-cover"
              />
              {/* Gold accent frame */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#B8924A]/30 -z-10" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-[#3A4A3A] text-white p-6 hidden md:block">
              <p className="font-[family-name:var(--font-playfair)] text-2xl font-500 italic text-[#D4A96A]">
                Frisch.
              </p>
              <p className="font-[family-name:var(--font-playfair)] text-2xl font-500 italic text-[#D4A96A]">
                Ehrlich.
              </p>
              <p className="font-[family-name:var(--font-playfair)] text-2xl font-500 italic text-[#D4A96A]">
                Apulisch.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
