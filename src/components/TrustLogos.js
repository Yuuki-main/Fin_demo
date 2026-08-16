"use client";

import { motion } from "framer-motion";
import { trustLogos } from "@/data/home";

function LogoPlaceholder({ label, width }) {
  return (
    <div
      className="flex items-center justify-center h-10 md:h-12 opacity-50 hover:opacity-70 transition-opacity"
      style={{ width: `${width}px` }}
      title={label}
    >
      <svg viewBox="0 0 80 32" className="w-full h-full text-brighte-navy" fill="currentColor">
        <rect x="2" y="6" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
        <text x="28" y="20" fontSize="7" fontWeight="600" fontFamily="system-ui, sans-serif" opacity="0.6">
          {label.split(" ").slice(0, 2).map((w, i) => (
            <tspan key={i} x="28" dy={i === 0 ? 0 : 9}>{w}</tspan>
          ))}
        </text>
      </svg>
    </div>
  );
}

export default function TrustLogos() {
  return (
    <section className="py-14 md:py-20 bg-white">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-x-6 gap-y-8 md:gap-x-8 md:gap-y-10 items-center justify-items-center"
        >
          {trustLogos.map((logo, i) => (
            <motion.div
              key={logo.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
            >
              <LogoPlaceholder label={logo.label} width={logo.width} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
