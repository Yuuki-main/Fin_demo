"use client";

import { motion } from "framer-motion";
import { mapLocations } from "@/data/home";

function MapDot({ loc, index }) {
  return (
    <motion.circle
      cx={loc.x * 2}
      cy={loc.y * 2.4}
      r={loc.color === "yellow" ? 3.5 : 3}
      fill={loc.color === "yellow" ? "#FFD23F" : "#4FC3F7"}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3 + index * 0.04, duration: 0.4 }}
    >
      <animate
        attributeName="opacity"
        values="0.6;1;0.6"
        dur={`${2.5 + (index % 3) * 0.5}s`}
        repeatCount="indefinite"
      />
      <animate
        attributeName="r"
        values={`${loc.color === "yellow" ? 3.5 : 3};${loc.color === "yellow" ? 4.2 : 3.8};${loc.color === "yellow" ? 3.5 : 3}`}
        dur={`${2.5 + (index % 3) * 0.5}s`}
        repeatCount="indefinite"
      />
    </motion.circle>
  );
}

export default function AustraliaMap() {
  return (
    <div className="relative w-full aspect-[4/5] max-w-[340px] mx-auto lg:mx-0 lg:ml-auto">
      <svg viewBox="0 0 200 240" className="w-full h-full" fill="none">
        <path
          d="M155 45 C165 42 175 48 178 58 C182 68 188 72 192 82 C196 92 198 105 195 118 C192 131 188 142 182 152 C176 162 168 170 158 178 C148 186 138 192 128 198 C118 204 108 210 98 215 C88 220 78 222 68 220 C58 218 48 212 42 202 C36 192 32 180 30 168 C28 156 26 144 28 132 C30 120 34 108 40 98 C46 88 54 78 64 70 C74 62 86 56 98 52 C110 48 122 46 135 44 C142 43 149 44 155 45 Z"
          fill="#14263D"
          opacity="0.95"
        />
        <ellipse cx="155" cy="225" rx="12" ry="8" fill="#14263D" opacity="0.9"/>
        {mapLocations.map((loc, i) => (
          <MapDot key={i} loc={loc} index={i} />
        ))}
      </svg>
    </div>
  );
}
