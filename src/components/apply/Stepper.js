"use client";

import { motion } from "framer-motion";

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8.5L6.5 12L13 4.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Stepper({ steps, currentIndex }) {
  const total = steps.length;
  const progress = ((currentIndex + 1) / total) * 100;

  return (
    <div>
      <div className="flex items-baseline justify-between mb-3">
        <p className="text-[11px] md:text-xs font-bold tracking-[0.12em] text-brighte-blue uppercase">
          Step {currentIndex + 1} of {total}
        </p>
        <p className="text-xs text-brighte-grey font-medium">
          {steps[currentIndex].label}
        </p>
      </div>

      <div
        className="h-1.5 w-full rounded-full bg-gray-200 overflow-hidden"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={currentIndex + 1}
        aria-valuetext={`Step ${currentIndex + 1} of ${total}: ${steps[currentIndex].label}`}
      >
        <motion.div
          className="h-full rounded-full bg-brighte-blue"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <ol className="hidden md:flex items-center gap-2 mt-4">
        {steps.map((step, index) => {
          const isComplete = index < currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <li key={step.id} className="flex items-center gap-2 flex-1 last:flex-none">
              <span
                className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold transition-colors ${
                  isComplete
                    ? "bg-brighte-blue text-white"
                    : isCurrent
                      ? "bg-brighte-blue/10 text-brighte-blue border border-brighte-blue"
                      : "bg-gray-100 text-brighte-grey"
                }`}
              >
                {isComplete ? <CheckIcon /> : index + 1}
              </span>
              <span
                className={`text-xs leading-snug whitespace-nowrap ${
                  isCurrent
                    ? "font-semibold text-brighte-navy"
                    : "text-brighte-grey"
                }`}
                aria-current={isCurrent ? "step" : undefined}
              >
                {step.label}
              </span>
              {index < steps.length - 1 && (
                <span className="hidden lg:block flex-1 h-px bg-gray-200 ml-1" />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
