"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const categories = [
  {
    title: "Frische Käse",
    description:
      "Burrata, Mozzarella, Ricotta, Pecorino, Caciocavallo — wöchentlich direkt aus Apulien.",
    // PLATZHALTER - durch echtes Olanda-Käse-Foto ersetzen
    image:
      "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=600&q=80&auto=format&fit=crop",
    tag: "Klassiker",
  },
  {
    title: "Puccia & Focaccia",
    description:
      "Das apulische Brot — knusprig, luftig, mit frischen Zutaten belegt. Täglich gebacken.",
    // PLATZHALTER - durch echtes Olanda-Puccia-Foto ersetzen
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80&auto=format&fit=crop",
    tag: "Hausgemacht",
  },
  {
    title: "Panini & Pizze",
    description:
      "Belegte Brote und Pizze mit hochwertigen italienischen Zutaten — schnell, gut, authentisch.",
    // PLATZHALTER - durch echtes Olanda-Panini-Foto ersetzen
    image:
      "https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=600&q=80&auto=format&fit=crop",
    tag: "Imbiss",
  },
  {
    title: "Frische Pasta",
    description:
      "Handgemachte Pasta nach traditionellen Rezepten — Orecchiette, Tagliatelle & mehr.",
    // PLATZHALTER - durch echtes Olanda-Pasta-Foto ersetzen
    image:
      "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=600&q=80&auto=format&fit=crop",
    tag: "Frisch",
  },
  {
    title: "Cannoli & Dolci",
    description:
      "Sizilianische Cannoli, Torronata und Süßigkeiten — für süße Momente.",
    // PLATZHALTER - durch echtes Olanda-Cannoli-Foto ersetzen
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80&auto=format&fit=crop",
    tag: "Dolce",
  },
  {
    title: "Weine & Spezialitäten",
    description:
      "Ausgewählte Süditalienische Weine, Olivenöl, Taralli, Nduja und weitere Feinkost.",
    // PLATZHALTER - durch echtes Olanda-Wein/Feinkost-Foto ersetzen
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80&auto=format&fit=crop",
    tag: "Feinkost",
  },
];

function Card({
  item,
  index,
}: {
  item: (typeof categories)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-white overflow-hidden cursor-default"
    >
      {/* Image */}
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Tag */}
        <span className="absolute top-4 left-4 bg-[#3A4A3A] text-white text-[10px] tracking-widest uppercase font-[family-name:var(--font-inter)] px-3 py-1">
          {item.tag}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-[family-name:var(--font-playfair)] text-xl text-[#2A2A2A] font-500 mb-2">
          {item.title}
        </h3>
        <p className="text-sm text-[#2A2A2A]/60 font-[family-name:var(--font-inter)] font-300 leading-relaxed">
          {item.description}
        </p>
      </div>

      {/* Bottom gold accent on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B8924A] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </motion.div>
  );
}

export default function Specialties() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="specialties" className="py-24 md:py-36 bg-[#F2EDE6]">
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
            Was uns ausmacht
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl text-[#2A2A2A] font-500 leading-tight">
            Unsere Spezialitäten
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((item, i) => (
            <Card key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
