"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function SustainabilityCard({ card, index }) {
  const showLearnMore = card.showLearnMore !== false && card.title;

  return (
    <motion.a
      href="#"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ y: -3 }}
      className={`group relative block overflow-hidden rounded-2xl ${card.heightClass} ${card.gridClass}`}
    >
      <Image
        src={card.image}
        alt={card.title || "Sustainability program"}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        sizes="(max-width: 768px) 100vw, 33vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

      {/* ACT badge */}
      {card.actBadge && (
        <div className="absolute top-4 left-4 bg-white/90 rounded px-2 py-1 text-[10px] font-bold text-brighte-navy tracking-wide">
          ACT
        </div>
      )}

      {/* Text overlay */}
      {card.title && (
        <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
          <h3 className="text-white text-lg md:text-xl font-bold leading-snug whitespace-pre-line mb-2">
            {card.title}
          </h3>
          {showLearnMore && (
            <span className="inline-flex items-center gap-1.5 text-white text-xs font-semibold tracking-[0.12em] uppercase group-hover:gap-2.5 transition-all">
              Learn More
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </span>
          )}
        </div>
      )}

      {/* Learn more only (no title) */}
      {!card.title && card.showLearnMore && (
        <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
          <span className="inline-flex items-center gap-1.5 text-white text-xs font-semibold tracking-[0.12em] uppercase group-hover:gap-2.5 transition-all">
            Learn More
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </span>
        </div>
      )}
    </motion.a>
  );
}
