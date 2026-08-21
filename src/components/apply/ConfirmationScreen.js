"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { nextSteps } from "@/data/apply";
import { formatCurrency, fortnightlyRepayment } from "@/lib/apply-validation";

function CheckIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 12.5L9.5 18L20 6.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon({ className }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={className}>
      <path
        d="M3 8H13M13 8L9 4M13 8L9 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ConfirmationScreen({ reference, data, headingRef }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-[720px]"
    >
      <div className="bg-white border border-gray-200/80 rounded-2xl shadow-sm px-6 py-10 md:px-10 md:py-12 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-16 h-16 rounded-full bg-brighte-green flex items-center justify-center text-white mb-6"
        >
          <CheckIcon />
        </motion.div>

        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-[28px] md:text-[36px] font-extrabold text-brighte-navy tracking-tight leading-tight focus:outline-none"
        >
          Application submitted
        </h1>

        <p className="mt-3 text-base md:text-lg text-brighte-charcoal leading-relaxed max-w-md mx-auto">
          Thanks {data.fullName.trim().split(" ")[0] || "there"} — your Home Energy Saver
          Loan application is with our NSW team.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
          <div className="bg-brighte-light/60 border border-gray-200/80 rounded-xl px-4 py-3">
            <p className="text-xs text-brighte-grey">Reference</p>
            <p className="text-sm font-extrabold text-brighte-navy mt-0.5">{reference}</p>
          </div>
          <div className="bg-brighte-light/60 border border-gray-200/80 rounded-xl px-4 py-3">
            <p className="text-xs text-brighte-grey">Amount</p>
            <p className="text-sm font-extrabold text-brighte-navy mt-0.5">
              {formatCurrency(data.loanAmount)}
            </p>
          </div>
          <div className="bg-brighte-light/60 border border-gray-200/80 rounded-xl px-4 py-3">
            <p className="text-xs text-brighte-grey">Per fortnight</p>
            <p className="text-sm font-extrabold text-brighte-navy mt-0.5">
              {formatCurrency(fortnightlyRepayment(data.loanAmount), {
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm text-brighte-grey leading-relaxed">
          We&apos;ve sent a confirmation to{" "}
          <span className="font-semibold text-brighte-navy">{data.email}</span>. Keep your
          reference handy if you need to call us.
        </p>
      </div>

      <div className="mt-6 bg-white border border-gray-200/80 rounded-2xl shadow-sm px-6 py-8 md:px-10">
        <h2 className="text-lg md:text-xl font-extrabold text-brighte-navy tracking-tight mb-6">
          What happens next
        </h2>

        <ol className="space-y-6">
          {nextSteps.map((step, index) => (
            <li key={step.id} className="flex gap-4">
              <span className="shrink-0 w-8 h-8 rounded-full bg-brighte-blue/10 text-brighte-blue flex items-center justify-center text-sm font-bold">
                {index + 1}
              </span>
              <div className="pt-0.5">
                <p className="text-[15px] font-bold text-brighte-navy leading-snug">
                  {step.title}
                </p>
                <p className="text-sm text-brighte-charcoal leading-relaxed mt-1">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <Link
          href="/"
          className="group flex items-center justify-center gap-2 flex-1 bg-brighte-yellow text-brighte-navy font-bold text-sm tracking-[0.14em] uppercase py-4 rounded-xl hover:bg-[#f5c820] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brighte-navy focus-visible:ring-offset-2"
        >
          Back to homepage
          <ArrowIcon className="group-hover:translate-x-0.5 transition-transform" />
        </Link>
        <Link
          href="/how-it-works"
          className="flex items-center justify-center flex-1 bg-white text-brighte-navy border border-brighte-navy/30 font-semibold text-sm py-4 rounded-xl hover:border-brighte-navy hover:shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brighte-navy focus-visible:ring-offset-2"
        >
          See how it works
        </Link>
      </div>
    </motion.div>
  );
}
