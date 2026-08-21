"use client";

import Image from "next/image";
import { trustSignals, whatYouWillNeed } from "@/data/apply";
import { formatCurrency, fortnightlyRepayment } from "@/lib/apply-validation";

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      className="shrink-0 mt-0.5"
      aria-hidden="true"
    >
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

export default function TrustPanel({ loanAmount, purposeLabel }) {
  const repayment = fortnightlyRepayment(loanAmount);

  return (
    <aside className="lg:sticky lg:top-24 space-y-4">
      <div className="bg-white border border-gray-200/80 rounded-xl p-5 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="shrink-0 w-12 h-12">
            <Image
              src="/images/nsw-gov-logo.svg"
              alt="NSW Government"
              width={48}
              height={48}
              className="w-full h-full"
            />
          </div>
          <p className="text-[13px] text-brighte-charcoal leading-relaxed pt-0.5">
            Official financial partner for the NSW Government&apos;s Home Energy Saver loan
            program, helping NSW households lower their energy bills and enhance comfort.
          </p>
        </div>
      </div>

      <div className="bg-brighte-light/60 border border-gray-200/80 rounded-xl p-5">
        <p className="text-[11px] font-bold tracking-[0.12em] text-brighte-blue uppercase mb-3">
          Your loan so far
        </p>

        <div className="flex items-baseline gap-2">
          <span className="text-[32px] font-extrabold text-brighte-navy leading-none">
            {formatCurrency(loanAmount)}
          </span>
          <span className="text-xs text-brighte-grey font-medium">borrowed</span>
        </div>

        <p className="text-sm text-brighte-charcoal mt-3 leading-relaxed">
          About{" "}
          <strong className="font-bold text-brighte-navy">
            {formatCurrency(repayment, { maximumFractionDigits: 2 })}
          </strong>{" "}
          per fortnight over 5 years.
        </p>

        {purposeLabel && (
          <p className="text-xs text-brighte-grey mt-2">For: {purposeLabel}</p>
        )}

        <p className="text-[11px] text-brighte-grey mt-3 leading-relaxed">
          Estimate only. 0% interest means you repay exactly what you borrow.
        </p>
      </div>

      <div className="bg-white border border-gray-200/80 rounded-xl p-5 shadow-sm">
        <ul className="space-y-4">
          {trustSignals.map((signal) => (
            <li key={signal.id} className="flex items-start gap-3">
              <span className="shrink-0 w-8 h-8 rounded-lg bg-brighte-light flex items-center justify-center text-brighte-blue">
                <CheckIcon />
              </span>
              <span>
                <span className="block text-sm font-bold text-brighte-navy leading-snug">
                  {signal.title}
                </span>
                <span className="block text-xs text-brighte-grey mt-0.5 leading-relaxed">
                  {signal.description}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white border border-gray-200/80 rounded-xl p-5 shadow-sm">
        <p className="text-sm font-bold text-brighte-navy mb-3">What you&apos;ll need</p>
        <ul className="space-y-2 text-brighte-charcoal">
          {whatYouWillNeed.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[13px] leading-relaxed">
              <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-brighte-yellow" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
