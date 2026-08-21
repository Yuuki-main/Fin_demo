"use client";

import { loanPurposes } from "@/data/apply";
import { RadioCardGroup, TextField } from "@/components/apply/FormField";
import {
  LOAN_MAX,
  LOAN_MIN,
  LOAN_STEP,
  formatCurrency,
  fortnightlyRepayment,
} from "@/lib/apply-validation";

function SunIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" />
    </svg>
  );
}

function BatteryIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="7" width="18" height="10" rx="2" />
      <path d="M22 11V13" strokeLinecap="round" />
      <path d="M11.5 9.5L9 12.5h3l-1.5 2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 3c2.5 3 4 5.2 4 7.5a4 4 0 01-8 0C8 8.2 9.5 6 12 3z" strokeLinejoin="round" />
      <path d="M6 20h12" strokeLinecap="round" />
      <path d="M8 16.5h8" strokeLinecap="round" />
    </svg>
  );
}

function WrenchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path
        d="M14.7 6.3a4 4 0 015.1 5.1l-8.4 8.4a2 2 0 01-2.8-2.8l8.4-8.4a1.5 1.5 0 00-2-2L6.6 13a4 4 0 01-1.3-6.6L8 9l1.5-1.5L6.8 4.8a4 4 0 017.9 1.5z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const purposeIcons = {
  sun: SunIcon,
  battery: BatteryIcon,
  heat: HeatIcon,
  wrench: WrenchIcon,
};

export default function LoanDetailsStep({ data, errors, setField, markTouched }) {
  const amount = Number(data.loanAmount);
  const safeAmount = Number.isFinite(amount) ? amount : LOAN_MIN;
  const repayment = fortnightlyRepayment(safeAmount);

  const handleAmountText = (value) => {
    const digits = value.replace(/[^\d]/g, "");
    setField("loanAmount", digits === "" ? "" : Number(digits));
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <label
              htmlFor="loan-amount-slider"
              className="block text-sm font-semibold text-brighte-navy mb-1.5"
            >
              How much would you like to borrow?
            </label>
            <p className="text-xs text-brighte-grey leading-relaxed">
              Between {formatCurrency(LOAN_MIN)} and {formatCurrency(LOAN_MAX)}, at 0%
              interest.
            </p>
          </div>
          <div className="text-right">
            <span className="block text-[32px] md:text-[36px] font-extrabold text-brighte-navy leading-none">
              {Number.isFinite(amount) ? formatCurrency(amount) : "—"}
            </span>
            <span className="block text-xs text-brighte-grey mt-1">
              ~{formatCurrency(repayment, { maximumFractionDigits: 2 })} per fortnight
            </span>
          </div>
        </div>

        <input
          id="loan-amount-slider"
          type="range"
          min={LOAN_MIN}
          max={LOAN_MAX}
          step={LOAN_STEP}
          value={Math.min(Math.max(safeAmount, LOAN_MIN), LOAN_MAX)}
          onChange={(event) => setField("loanAmount", Number(event.target.value))}
          onBlur={() => markTouched("loanAmount")}
          aria-describedby="loan-amount-range"
          className="w-full h-2 accent-brighte-blue cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brighte-blue focus-visible:ring-offset-2 rounded-full"
        />
        <div
          id="loan-amount-range"
          className="flex justify-between text-xs text-brighte-grey mt-2"
        >
          <span>{formatCurrency(LOAN_MIN)}</span>
          <span>{formatCurrency(LOAN_MAX)}</span>
        </div>

        <div className="mt-4 max-w-[220px]">
          <TextField
            label="Or enter an exact amount"
            inputMode="numeric"
            value={data.loanAmount === "" ? "" : `$${Number(data.loanAmount).toLocaleString("en-AU")}`}
            onChange={handleAmountText}
            onBlur={() => markTouched("loanAmount")}
            error={errors.loanAmount}
            placeholder="$5,000"
          />
        </div>
      </div>

      <div>
        <RadioCardGroup
          legend="What will the loan be used for?"
          hint="Choose the upgrade closest to what you're planning."
          name="purpose"
          value={data.purpose}
          onChange={(value) => {
            setField("purpose", value);
            markTouched("purpose");
          }}
          options={loanPurposes}
          error={errors.purpose}
          renderIcon={(option) => {
            const Icon = purposeIcons[option.icon];
            return <Icon />;
          }}
        />

        {data.purpose === "other" && (
          <div className="mt-4">
            <TextField
              label="Tell us about the upgrade"
              value={data.purposeDetail}
              onChange={(value) => setField("purposeDetail", value)}
              onBlur={() => markTouched("purposeDetail")}
              error={errors.purposeDetail}
              placeholder="e.g. Ceiling insulation and an EV charger"
              maxLength={120}
            />
          </div>
        )}
      </div>

      <p className="text-xs text-brighte-grey leading-relaxed">
        No fees and no interest — you repay exactly what you borrow. Checking your
        eligibility won&apos;t affect your credit score.
      </p>
    </div>
  );
}
