"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Truck, UtensilsCrossed, Heart } from "lucide-react";

const pillars = [
  {
    Icon: Truck,
    title: "Wöchentlich frisch",
    subtitle: "Direkt aus Apulien",
    description:
      "Unsere Käse reisen jede Woche frisch aus der Heimat nach Heidelberg — von der Produktion direkt in Ihr Glas.",
  },
  {
    Icon: Heart,
    title: "Familienrezepte",
    subtitle: "Seit 1990",
    description:
      "Überlieferte Rezepte aus Süditalien, weitergegeben von Generation zu Generation. Keine Kompromisse bei Qualität.",
  },
  {
    Icon: UtensilsCrossed,
    title: "Hausgemacht",
    subtitle: "Täglich frisch vor Ort",
    description:
      "Focaccia, Puccia und Cannoli werden täglich in unserem Laden frisch zubereitet — genau wie in Apulien.",
  },
];

export default function USP() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-36 bg-[#3A4A3A]">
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
            Unser Versprechen
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl text-white font-500 leading-tight">
            Warum Olanda{" "}
            <span className="italic text-[#D4A96A]">Italy</span>
          </h2>
        </motion.div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-10 md:gap-16">
          {pillars.map(({ Icon, title, subtitle, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12 }}
              className="text-center md:text-left"
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-14 h-14 border border-[#B8924A]/40 mb-6">
                <Icon size={22} className="text-[#B8924A]" strokeWidth={1.5} />
              </div>

              <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-white font-500 mb-1">
                {title}
              </h3>
              <p className="text-[#B8924A] text-xs tracking-widest uppercase font-[family-name:var(--font-inter)] mb-4">
                {subtitle}
              </p>
              <p className="text-white/60 text-sm font-[family-name:var(--font-inter)] font-300 leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Divider quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-20 md:mt-28 text-center border-t border-white/10 pt-16"
        >
          <blockquote className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl text-white/80 italic font-400 leading-relaxed max-w-2xl mx-auto">
            &ldquo;Essen ist Erinnerung. Und Erinnerung ist Heimat.&rdquo;
          </blockquote>
          <p className="text-white/30 text-xs font-[family-name:var(--font-inter)] tracking-widest uppercase mt-4">
            — Familie Olanda
          </p>
        </motion.div>
      </div>
    </section>
  );
}
