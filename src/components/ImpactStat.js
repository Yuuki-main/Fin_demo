"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export default function ImpactStat({ stat, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [displayValue, setDisplayValue] = useState(stat.value);

  useEffect(() => {
    if (!isInView) return;

    const match = stat.value.match(/^([\d.]+)(.*)$/);
    if (!match) {
      setDisplayValue(stat.value);
      return;
    }

    const target = parseFloat(match[1]);
    const suffix = match[2];
    const duration = 1200;
    const start = performance.now();
    const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;

    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const formatted =
        decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
      setDisplayValue(formatted + suffix);
      if (progress < 1) requestAnimationFrame(animate);
    };

    setDisplayValue("0" + suffix);
    requestAnimationFrame(animate);
  }, [isInView, stat.value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className="bg-[#f4f7f9] border border-gray-200/80 rounded-xl px-4 py-3 min-w-[118px] text-center shadow-sm"
    >
      <div className="text-xl font-extrabold text-brighte-blue leading-none">
        {displayValue}
      </div>
      <div className="text-xs text-brighte-grey mt-1 font-medium">{stat.unit}</div>
    </motion.div>
  );
}

function ArrowRight() {
  return (
    <svg width="20" height="14" viewBox="0 0 20 14" className="text-gray-300 mx-auto">
      <path d="M2 7H16M16 7L12 3M16 7L12 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg width="14" height="20" viewBox="0 0 14 20" className="text-gray-300 mx-auto">
      <path d="M7 2V16M7 16L3 12M7 16L11 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function StatsFlow({ stats }) {
  const [tonsShort, tonsLong, gwh, installsShort, installsLong] = stats;

  return (
    <div
      className="inline-grid items-center justify-items-center"
      style={{
        gridTemplateColumns: "auto 20px auto",
        gridTemplateRows: "auto 18px auto 18px auto",
        gap: "2px",
      }}
    >
      <div style={{ gridColumn: 1, gridRow: 1 }}>
        <ImpactStat stat={tonsShort} index={0} />
      </div>
      <div style={{ gridColumn: 2, gridRow: 1 }}>
        <ArrowRight />
      </div>
      <div style={{ gridColumn: 3, gridRow: 1 }}>
        <ImpactStat stat={tonsLong} index={1} />
      </div>

      <div style={{ gridColumn: 1, gridRow: 2 }}>
        <ArrowDown />
      </div>
      <div style={{ gridColumn: 3, gridRow: 2 }}>
        <ArrowDown />
      </div>

      <div style={{ gridColumn: 1, gridRow: 3 }}>
        <ImpactStat stat={gwh} index={2} />
      </div>
      <div style={{ gridColumn: 2, gridRow: 3 }}>
        <ArrowRight />
      </div>
      <div style={{ gridColumn: 3, gridRow: 3 }}>
        <ImpactStat stat={installsShort} index={3} />
      </div>

      <div style={{ gridColumn: 1, gridRow: 4 }}>
        <ArrowDown />
      </div>

      <div style={{ gridColumn: 1, gridRow: 5 }}>
        <ImpactStat stat={installsLong} index={4} />
      </div>
    </div>
  );
}
