"use client";

import { motion } from "framer-motion";

function SavingsIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6"/>
    </svg>
  );
}

function FinanceIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
      <path d="M9 22V12h6v10"/>
    </svg>
  );
}

function FeesIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 6v6l4 2"/>
    </svg>
  );
}

const iconMap = {
  savings: SavingsIcon,
  finance: FinanceIcon,
  fees: FeesIcon,
};

export default function BenefitCard({ card, index }) {
  const Icon = iconMap[card.icon];

  const renderText = () => {
    if (!card.bold) return card.text;
    const parts = card.text.split(card.bold);
    return (
      <>
        {parts[0]}
        <strong className="font-bold text-brighte-dark">{card.bold}</strong>
        {parts[1]}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -3 }}
      className="flex flex-col items-center text-center bg-brighte-cream rounded-xl px-6 py-10 md:py-12 h-full"
    >
      <div className="w-16 h-16 rounded-full bg-brighte-green flex items-center justify-center mb-6 shrink-0">
        <Icon />
      </div>
      <p className="text-[17px] md:text-lg text-brighte-dark/80 leading-relaxed max-w-[280px]">
        {renderText()}
      </p>
    </motion.div>
  );
}
