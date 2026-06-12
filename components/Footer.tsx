"use client";

import { ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#2A2A2A] text-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Top row */}
        <div className="grid sm:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-500 mb-3">
              Olanda <span className="italic text-[#B8924A]">Italy</span>
            </h3>
            <p className="text-white/50 text-sm font-[family-name:var(--font-inter)] font-300 leading-relaxed">
              Apulische Feinkost & Imbiss
              <br />
              in Heidelberg seit 2020
            </p>
          </div>

          {/* Address */}
          <div>
            <p className="text-xs uppercase tracking-widest text-white/30 font-[family-name:var(--font-inter)] mb-4">
              Adresse
            </p>
            <p className="text-white/70 text-sm font-[family-name:var(--font-inter)] font-300 leading-relaxed">
              Plöck 8<br />
              69117 Heidelberg
              <br />
              <a
                href="tel:+4915224071850"
                className="hover:text-[#B8924A] transition-colors"
              >
                01522 4071850
              </a>
            </p>
          </div>

          {/* Delivery & Social */}
          <div>
            <p className="text-xs uppercase tracking-widest text-white/30 font-[family-name:var(--font-inter)] mb-4">
              Bestellen über
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Lieferando", "Wolt", "Uber Eats"].map((platform) => (
                <span
                  key={platform}
                  className="text-xs px-3 py-1.5 border border-white/20 text-white/60 font-[family-name:var(--font-inter)]"
                >
                  {platform}
                </span>
              ))}
            </div>
            <a
              href="https://www.instagram.com/olanda.italy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/60 hover:text-[#B8924A] transition-colors text-sm font-[family-name:var(--font-inter)]"
            >
              <ExternalLink size={16} />
              @olanda.italy
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8">
          <p className="text-white/25 text-xs font-[family-name:var(--font-inter)]">
            © {new Date().getFullYear()} Olanda Italy. Alle Rechte vorbehalten.
          </p>
          <p className="text-white/25 text-xs font-[family-name:var(--font-inter)]">
            Frische aus Apulien — direkt zu Ihnen
          </p>
        </div>
      </div>
    </footer>
  );
}
