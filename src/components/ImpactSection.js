"use client";

import { motion } from "framer-motion";
import { impactStats, schemeCards } from "@/data/home";
import { StatsFlow } from "./ImpactStat";
import ImpactVisual from "./ImpactVisual";

export default function ImpactSection() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-[26px] md:text-[32px] font-extrabold text-brighte-navy mb-8 md:mb-10 tracking-tight"
        >
          Australia&apos;s leader in solar finance
        </motion.h2>

        {/* Stats + visual */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6 lg:gap-10 items-start mb-6">
          <div>
            <StatsFlow stats={impactStats} />

            {/* Scheme cards */}
            <div className="grid grid-cols-2 gap-3 mt-6 max-w-[400px]">
              {schemeCards.map((scheme) => (
                <motion.div
                  key={scheme.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  className={`rounded-xl px-5 py-4 ${
                    scheme.variant === "blue"
                      ? "bg-brighte-navy text-white"
                      : "bg-brighte-yellow text-brighte-navy"
                  }`}
                >
                  <div className="text-xs font-bold tracking-wide opacity-90 mb-1">
                    {scheme.label}
                  </div>
                  <div
                    className={`text-2xl md:text-[28px] font-extrabold leading-tight ${
                      scheme.variant === "blue" ? "text-brighte-yellow" : ""
                    }`}
                  >
                    {scheme.amount}
                  </div>
                  <div className="text-xs font-medium opacity-80 mt-0.5">
                    {scheme.subtitle}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="h-[280px] md:h-[320px] lg:h-full lg:min-h-[340px]">
            <ImpactVisual />
          </div>
        </div>

        {/* CTA */}
        <motion.a
          href="#"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="group flex items-center justify-center gap-2 w-full bg-brighte-yellow text-brighte-navy font-bold text-sm tracking-[0.14em] uppercase py-4 rounded-xl hover:bg-[#f5c820] transition-colors"
        >
          Why Choose Solvanta
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="group-hover:translate-x-0.5 transition-transform"
          >
            <path
              d="M3 8H13M13 8L9 4M13 8L9 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.a>
      </div>
    </section>
  );
}
