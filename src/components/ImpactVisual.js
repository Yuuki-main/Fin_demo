"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { images } from "@/data/images";
import { mapLocations } from "@/data/home";

export default function ImpactVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative w-full h-full min-h-[280px] rounded-2xl overflow-hidden"
    >
      <Image
        src={images.impactSolarVisual}
        alt="Solar installations across Australia"
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 420px"
      />
      {/* Dark overlay to echo the reference map tone */}
      <div className="absolute inset-0 bg-brighte-navy/55" />

      {/* Location dots */}
      {mapLocations.slice(0, 16).map((loc, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.04, duration: 0.35 }}
          className="absolute rounded-full"
          style={{
            left: `${loc.x}%`,
            top: `${loc.y * 0.85}%`,
            width: loc.color === "yellow" ? 10 : 8,
            height: loc.color === "yellow" ? 10 : 8,
            backgroundColor: loc.color === "yellow" ? "#FFD23F" : "#4FC3F7",
            boxShadow: `0 0 8px ${loc.color === "yellow" ? "#FFD23F" : "#4FC3F7"}`,
          }}
        />
      ))}
    </motion.div>
  );
}
