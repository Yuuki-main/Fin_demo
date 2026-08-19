"use client";

import { motion } from "framer-motion";

export default function ImpactVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative w-full h-full min-h-[280px] rounded-2xl overflow-hidden"
    >
      <video
        src="/videos/impact-solar.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-label="Solar installations across Australia"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </motion.div>
  );
}
