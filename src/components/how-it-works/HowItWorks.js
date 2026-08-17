"use client";

import { motion } from "framer-motion";
import { timelineSteps } from "@/data/how-it-works";
import TimelineStep from "./TimelineStep";

export default function HowItWorks() {
  return (
    <section id="timeline" className="py-16 md:py-24 lg:py-28 bg-white">
      <div className="mx-auto max-w-[1220px] px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 md:mb-20 lg:mb-24"
        >
          <h2 className="text-[32px] md:text-[40px] lg:text-[44px] font-extrabold text-brighte-dark tracking-tight leading-tight">
            How Solvanta works
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical timeline line - desktop center */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2" />

          {/* Vertical timeline line - mobile left */}
          <div className="lg:hidden absolute left-3 top-0 bottom-0 w-px bg-gray-200" />

          <div className="space-y-20 md:space-y-28 lg:space-y-32">
            {timelineSteps.map((step, index) => (
              <TimelineStep
                key={step.id}
                step={step}
                index={index}
                isLast={index === timelineSteps.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
