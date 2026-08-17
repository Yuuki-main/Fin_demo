"use client";

import { motion } from "framer-motion";
import { whyBrighteCards } from "@/data/how-it-works";
import BenefitCard from "./BenefitCard";

export default function WhyBrighte() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-[1220px] px-5 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[28px] md:text-[36px] font-extrabold text-brighte-dark text-center mb-12 md:mb-16 tracking-tight"
        >
          Why Solvanta?
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-8">
          {whyBrighteCards.map((card, index) => (
            <BenefitCard key={card.id} card={card} index={index} />
          ))}
        </div>

        <p className="text-center text-sm text-brighte-dark/50 max-w-xl mx-auto">
          *(Deloitte Access Economics - Solvanta Consumer and Vendor Study 2019)
        </p>
      </div>
    </section>
  );
}
