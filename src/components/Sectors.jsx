import React from 'react';
import { ArrowUpRight, Layers3, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { WhatsAppIcon } from './WhatsAppIcon';
import { companyData } from '../data/content';

export const Sectors = () => {
  const openWhatsAppSector = (sectorTitle) => {
    const text = encodeURIComponent(`Halo Tim Bhuminawatara, saya ingin konsultasi mengenai layanan untuk sektor: ${sectorTitle}.`);
    window.open(`https://wa.me/${companyData.contact.phoneClean}?text=${text}`, '_blank');
  };

  return (
    <section id="sektor" className="py-14 sm:py-20 lg:py-28 bg-[#f8faf8] relative border-t border-slate-100 overflow-hidden">
      
      {/* Background Subtle Atmospheric Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-100/30 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl space-y-2 sm:space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf5ee] text-[#1a683d] text-xs font-bold uppercase tracking-wider border border-[#1a683d]/20 shadow-xs">
            <Layers3 className="w-3.5 h-3.5" />
            <span>Sektor & Spesialisasi</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#0c331e] tracking-tight leading-snug sm:leading-tight">
            Solusi Relevan untuk Setiap Karakteristik Industri
          </h2>

          <p className="text-xs sm:text-base text-slate-600 leading-relaxed font-normal">
            Kami mengintegrasikan kajian teknis lingkungan, inventarisasi kehutanan, reklamasi lahan, dan data geospasial presisi untuk mendampingi beragam sektor industri strategis di Indonesia.
          </p>
        </motion.div>

        {/* 4 Sector Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {companyData.sectors.map((sec, idx) => (
            <motion.div
              key={sec.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:border-[#1a683d]/50 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                {/* Photo Header */}
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <img
                    src={sec.image}
                    alt={sec.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                  
                  {/* Step Index Badge */}
                  <span className="absolute top-3.5 left-3.5 font-mono text-xs font-black px-2.5 py-1 rounded-lg bg-[#0c321e]/90 text-[#86efac] backdrop-blur-md border border-white/10">
                    0{idx + 1}
                  </span>

                  {/* Industry Category Tag */}
                  <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#86efac] block">
                      {sec.sector}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6 space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-[#1a683d] transition-colors">
                    {sec.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {sec.desc}
                  </p>
                </div>
              </div>

              {/* Action Button: WhatsApp inquiry for this specific sector */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => openWhatsAppSector(sec.title)}
                  className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-[#eef7f1] text-[#0c321e] text-xs font-bold transition-colors border border-slate-100 group-hover:border-[#1a683d]/30"
                >
                  <span className="truncate">Konsultasi Sektor Ini</span>
                  <ArrowUpRight className="w-4 h-4 text-[#1a683d] shrink-0" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
