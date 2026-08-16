"use client";

import { motion } from "framer-motion";
import { benefitCards } from "@/data/home";
import { staggerContainer, fadeUp } from "@/lib/motion";

function PlugIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 22V16M9 6V2M15 6V2"/>
      <rect x="7" y="6" width="10" height="10" rx="2"/>
      <path d="M7 12H5C3.89543 12 3 12.8954 3 14V14C3 15.1046 3.89543 16 5 16H19C20.1046 16 21 15.1046 21 14V14C21 12.8954 20.1046 12 19 12H17"/>
    </svg>
  );
}

function BatteryIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="7" width="18" height="10" rx="2"/>
      <path d="M22 11V13"/>
      <path d="M6 11V13M10 11V13M14 11V13"/>
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z"/>
      <path d="M14 2V8H20"/>
      <path d="M8 13H16M8 17H12"/>
    </svg>
  );
}

const iconMap = {
  plug: PlugIcon,
  battery: BatteryIcon,
  document: DocumentIcon,
};

export default function BenefitStrip() {
  return (
    <section className="relative z-10 -mt-2 md:-mt-8 pb-10 md:pb-16 bg-brighte-light/60">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8 pt-2 md:pt-4">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4"
        >
          {benefitCards.map((card, i) => {
            const Icon = iconMap[card.icon];
            return (
              <motion.div
                key={card.id}
                custom={i * 0.08}
                variants={fadeUp}
                className="flex items-center gap-3 md:gap-4 bg-white border border-gray-200/80 rounded-xl px-4 py-3.5 md:px-5 md:py-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="shrink-0 w-10 h-10 rounded-lg bg-brighte-light flex items-center justify-center text-brighte-blue">
                  <Icon />
                </div>
                <p className="text-sm font-medium text-brighte-navy leading-snug whitespace-pre-line">
                  {card.text}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
