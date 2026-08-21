"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { applySteps, loanPurposes } from "@/data/apply";
import {
  createReferenceNumber,
  initialApplication,
  isStepValid,
  validateStep,
} from "@/lib/apply-validation";
import Stepper from "@/components/apply/Stepper";
import TrustPanel from "@/components/apply/TrustPanel";
import ConfirmationScreen from "@/components/apply/ConfirmationScreen";
import LoanDetailsStep from "@/components/apply/steps/LoanDetailsStep";
import PersonalDetailsStep from "@/components/apply/steps/PersonalDetailsStep";
import EmploymentStep from "@/components/apply/steps/EmploymentStep";
import PropertyStep from "@/components/apply/steps/PropertyStep";
import ReviewStep from "@/components/apply/steps/ReviewStep";

const stepComponents = {
  loan: LoanDetailsStep,
  personal: PersonalDetailsStep,
  employment: EmploymentStep,
  property: PropertyStep,
  review: ReviewStep,
};

const stepIntros = {
  loan: "Tell us how much you need and what you're upgrading.",
  personal: "We need a few details to confirm who you are.",
  employment: "This helps us check the repayments are comfortable for you.",
  property: "The upgrade needs to happen at a property you own in NSW.",
  review: "Check everything over before you submit.",
};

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

function Spinner() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      className="animate-spin"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path
        d="M21 12a9 9 0 00-9-9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MobileTrustStrip() {
  return (
    <ul className="lg:hidden grid grid-cols-3 gap-2 mb-6">
      {["0% interest", "No fees", "NSW funded"].map((item) => (
        <li
          key={item}
          className="bg-brighte-light/70 border border-gray-200/80 rounded-lg px-2 py-2 text-center text-[11px] font-bold text-brighte-navy leading-snug"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function LoanApplication() {
  const [data, setData] = useState(initialApplication);
  const [touched, setTouched] = useState({});
  const [stepIndex, setStepIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState("");

  const headingRef = useRef(null);
  const hasNavigated = useRef(false);

  const step = applySteps[stepIndex];
  const isLastStep = stepIndex === applySteps.length - 1;

  const errors = useMemo(() => validateStep(step.id, data), [step.id, data]);
  const visibleErrors = useMemo(() => {
    return Object.fromEntries(
      Object.entries(errors).filter(([field]) => touched[field])
    );
  }, [errors, touched]);

  const canContinue = isStepValid(step.id, data);
  const showBlockedHint =
    !canContinue && Object.keys(visibleErrors).length > 0 && !submitting;

  const setField = useCallback((field, value) => {
    setData((current) => ({ ...current, [field]: value }));
  }, []);

  const markTouched = useCallback((field) => {
    setTouched((current) => ({ ...current, [field]: true }));
  }, []);

  // Move focus to the new step so keyboard and screen reader users follow along.
  useEffect(() => {
    if (!hasNavigated.current) return;
    headingRef.current?.focus();
    headingRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [stepIndex, reference]);

  const goToStep = useCallback((index) => {
    hasNavigated.current = true;
    setStepIndex(index);
  }, []);

  const handleBack = () => {
    if (stepIndex > 0) goToStep(stepIndex - 1);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!canContinue) {
      setTouched((current) => {
        const next = { ...current };
        Object.keys(errors).forEach((field) => {
          next[field] = true;
        });
        return next;
      });
      return;
    }

    if (!isLastStep) {
      goToStep(stepIndex + 1);
      return;
    }

    // Demo only — no request is made and nothing is stored.
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      hasNavigated.current = true;
      setReference(createReferenceNumber());
      toast.success("Application submitted successfully.");
    }, 1400);
  };

  const purposeLabel = loanPurposes.find(
    (purpose) => purpose.id === data.purpose
  )?.label;

  if (reference) {
    return (
      <section className="bg-brighte-light/40 py-10 md:py-16">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <ConfirmationScreen
            reference={reference}
            data={data}
            headingRef={headingRef}
          />
        </div>
      </section>
    );
  }

  const StepComponent = stepComponents[step.id];

  return (
    <section className="bg-brighte-light/40 py-10 md:py-14">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="max-w-[720px] mb-8 md:mb-10">
          <p className="text-[11px] md:text-xs font-bold tracking-[0.12em] text-brighte-blue uppercase mb-3">
            Official NSW Government Launch Partner
          </p>
          <h1 className="text-[32px] md:text-[40px] font-extrabold leading-[1.08] text-brighte-navy tracking-tight mb-3">
            Apply for the Home Energy Saver Loan
          </h1>
          <p className="text-base md:text-lg text-brighte-charcoal leading-relaxed">
            A 0% interest, no-fee loan funded by the NSW Government. It takes about five
            minutes and won&apos;t affect your credit score.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-6 lg:gap-8 items-start">
          <div className="bg-white border border-gray-200/80 rounded-2xl shadow-sm p-5 md:p-8">
            <MobileTrustStrip />

            <Stepper steps={applySteps} currentIndex={stepIndex} />

            <form onSubmit={handleSubmit} noValidate className="mt-8">
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="text-xl md:text-2xl font-extrabold text-brighte-navy tracking-tight focus:outline-none"
              >
                {step.label}
              </h2>
              <p className="text-sm text-brighte-grey mt-1.5 mb-6 leading-relaxed">
                {stepIntros[step.id]}
              </p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <StepComponent
                    data={data}
                    errors={visibleErrors}
                    setField={setField}
                    markTouched={markTouched}
                    onEditStep={goToStep}
                  />
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col-reverse sm:flex-row sm:items-center gap-3">
                {stepIndex > 0 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-brighte-navy bg-white border border-brighte-navy/30 rounded-lg hover:border-brighte-navy hover:shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brighte-navy focus-visible:ring-offset-2"
                  >
                    Back
                  </button>
                )}

                <div className="sm:ml-auto flex flex-col items-stretch sm:items-end gap-2">
                  <button
                    type="submit"
                    disabled={!canContinue || submitting}
                    className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-brighte-blue rounded-lg hover:bg-[#123d7a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brighte-blue focus-visible:ring-offset-2 disabled:bg-gray-300 disabled:text-white disabled:cursor-not-allowed"
                  >
                    {submitting && <Spinner />}
                    {submitting
                      ? "Submitting…"
                      : isLastStep
                        ? "Submit application"
                        : "Continue"}
                    {!submitting && (
                      <ArrowIcon className="group-hover:translate-x-0.5 transition-transform group-disabled:translate-x-0" />
                    )}
                  </button>

                  {showBlockedHint && (
                    <p className="text-xs text-brighte-grey text-center sm:text-right">
                      Complete the highlighted fields to continue.
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>

          <TrustPanel loanAmount={data.loanAmount} purposeLabel={purposeLabel} />
        </div>
      </div>
    </section>
  );
}
