"use client";

import { motion } from "framer-motion";

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="inline-block ml-1.5 group-hover:translate-x-0.5 transition-transform">
      <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function DiagonalPattern() {
  return (
    <div className="absolute bottom-0 right-0 w-[200px] h-[140px] opacity-[0.1] pointer-events-none overflow-hidden">
      <svg viewBox="0 0 200 140" className="w-full h-full" fill="none">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <line
            key={i}
            x1={i * 24 - 20}
            y1="140"
            x2={i * 24 + 70}
            y2="0"
            stroke="white"
            strokeWidth="1.5"
          />
        ))}
      </svg>
    </div>
  );
}

export default function PrimaryCTA() {
  return (
    <section className="relative z-10 -mb-8 md:-mb-12">
      <div className="mx-auto max-w-[1220px] px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative bg-brighte-green rounded-2xl px-8 py-12 md:py-14 lg:py-16 text-center overflow-hidden shadow-lg"
        >
          <DiagonalPattern />
          <div className="relative z-10">
            <h2 className="text-[28px] md:text-[36px] font-extrabold text-white mb-3 tracking-tight">
              Ready to get started?
            </h2>
            <p className="text-white/90 text-[17px] md:text-lg mb-8 max-w-lg mx-auto leading-relaxed">
              First, we&apos;ll help you find some trusted tradies to give you a quote.
            </p>
            <a
              href="#"
              className="group inline-flex items-center bg-brighte-dark text-white font-semibold text-[15px] px-7 py-3.5 rounded-lg hover:bg-[#0f1218] transition-colors"
            >
              Get quotes
              <ArrowIcon />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
