"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Über uns", href: "#story" },
  { label: "Spezialitäten", href: "#specialties" },
  { label: "Catering", href: "#catering" },
  { label: "Kontakt", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#FAF7F2]/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span
              className={`font-[family-name:var(--font-playfair)] text-xl font-700 tracking-wide transition-colors duration-300 ${
                scrolled ? "text-[#2A2A2A]" : "text-white"
              }`}
            >
              Olanda <span className="text-[#B8924A] italic">Italy</span>
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-[family-name:var(--font-inter)] font-400 tracking-wide transition-colors duration-300 hover:text-[#B8924A] ${
                  scrolled ? "text-[#2A2A2A]/80" : "text-white/90"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className={`text-sm px-5 py-2 border transition-all duration-300 rounded-none font-[family-name:var(--font-inter)] tracking-widest uppercase text-xs ${
                scrolled
                  ? "border-[#3A4A3A] text-[#3A4A3A] hover:bg-[#3A4A3A] hover:text-white"
                  : "border-white text-white hover:bg-white hover:text-[#2A2A2A]"
              }`}
            >
              Besuch uns
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 transition-colors duration-300 ${
              scrolled ? "text-[#2A2A2A]" : "text-white"
            }`}
            aria-label="Menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#FAF7F2] flex flex-col items-center justify-center gap-8"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="font-[family-name:var(--font-playfair)] text-3xl text-[#2A2A2A] hover:text-[#B8924A] transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: links.length * 0.07 }}
              className="mt-4 px-8 py-3 bg-[#3A4A3A] text-white text-xs tracking-widest uppercase font-[family-name:var(--font-inter)]"
            >
              Besuch uns
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
